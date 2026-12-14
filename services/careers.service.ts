import api from './api';

export interface GetJobsParams {
  page?: number;
  limit?: number;
  status?: string;
  keyword?: string;
  department?: string;
}

export interface GetApplicationsParams {
  page?: number;
  limit?: number;
  status?: string;
  jobId?: string | number;
  keyword?: string;
}

export const careersService = {
  /**
   * Lấy danh sách tin tuyển dụng (có phân trang, bộ lọc)
   */
  async getJobs(params?: GetJobsParams) {
    try {
      const queryParams: any = { ...params };
      if (queryParams.status === 'all') delete queryParams.status;
      if (queryParams.department === 'all') delete queryParams.department;
      if (!queryParams.keyword?.trim()) delete queryParams.keyword;

      const res: any = await api.get('/jobs', { params: queryParams });
      return res || { data: [], total: 0, totalPages: 1 };
    } catch (error) {
      console.error('[careersService.getJobs] Error:', error);
      return { data: [], total: 0, totalPages: 1 };
    }
  },

  /**
   * Cập nhật trạng thái / thông tin việc làm
   */
  async updateJob(id: string | number, data: any) {
    try {
      const res = await api.patch(`/jobs/${id}`, data);
      return res?.data || res;
    } catch (error) {
      console.error('[careersService.updateJob] Error:', error);
      throw error;
    }
  },

  /**
   * Xóa 1 tin tuyển dụng
   */
  async deleteJob(id: string | number) {
    try {
      const res = await api.delete(`/jobs/${id}`);
      return res?.data || res;
    } catch (error) {
      console.error('[careersService.deleteJob] Error:', error);
      throw error;
    }
  },

  /**
   * Xóa nhiều tin tuyển dụng
   */
  async bulkDeleteJobs(ids: (string | number)[]) {
    return Promise.all(ids.map((id) => this.deleteJob(id).catch(() => null)));
  },

  /**
   * Lấy danh sách hồ sơ ứng viên nộp CV (có phân trang, bộ lọc)
   */
  async getApplications(params?: GetApplicationsParams) {
    try {
      const queryParams: any = { ...params };
      if (queryParams.jobId === 'all') delete queryParams.jobId;
      if (queryParams.jobId) queryParams.jobId = Number(queryParams.jobId);
      if (queryParams.status === 'all') delete queryParams.status;
      if (queryParams.keyword?.trim()) {
        queryParams.search = queryParams.keyword.trim();
        delete queryParams.keyword;
      }

      const res: any = await api.get('/jobs/applications/all', { params: queryParams });
      return res || { data: [], total: 0, totalPages: 1 };
    } catch (error) {
      console.error('[careersService.getApplications] Error:', error);
      return { data: [], total: 0, totalPages: 1 };
    }
  },

  /**
   * Cập nhật trạng thái xử lý & ghi chú của hồ sơ
   */
  async updateApplication(id: string | number, data: { status: string; adminNotes?: string }) {
    try {
      const res = await api.patch(`/jobs/applications/${id}`, data);
      return res?.data || res;
    } catch (error) {
      console.error('[careersService.updateApplication] Error:', error);
      throw error;
    }
  },

  /**
   * Xóa 1 hồ sơ ứng viên
   */
  async deleteApplication(id: string | number) {
    try {
      const res = await api.delete(`/jobs/applications/${id}`);
      return res?.data || res;
    } catch (error) {
      console.error('[careersService.deleteApplication] Error:', error);
      throw error;
    }
  },

  /**
   * Xóa nhiều hồ sơ ứng viên
   */
  async bulkDeleteApplications(ids: (string | number)[]) {
    return Promise.all(ids.map((id) => this.deleteApplication(id).catch(() => null)));
  },

  /**
   * Đồng bộ 1 hồ sơ sang HRM để AI tự động sàng lọc & chấm điểm
   */
  async syncApplicationToHrm(id: string | number) {
    try {
      const res = await api.post(`/jobs/applications/${id}/sync-to-hrm`);
      return res?.data || res;
    } catch (error) {
      console.error('[careersService.syncApplicationToHrm] Error:', error);
      throw error;
    }
  },

  /**
   * Đồng bộ nhiều hồ sơ sang HRM để AI sàng lọc hàng loạt
   */
  async bulkSyncApplicationsToHrm(ids: (string | number)[]) {
    try {
      const numericIds = ids.map((id) => Number(id)).filter((id) => !isNaN(id));
      const res: any = await api.post('/jobs/applications/bulk-sync-to-hrm', { ids: numericIds });
      return res?.data || res;
    } catch (error) {
      console.warn('[careersService.bulkSyncApplicationsToHrm] Fallback loop:', error);
      return Promise.all(ids.map((id) => this.syncApplicationToHrm(id).catch(() => null)));
    }
  },
};

export default careersService;

