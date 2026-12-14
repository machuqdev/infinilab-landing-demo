import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import notice from '@/lib/notice';
import STORAGE, { deleteStorage, getStorage } from '@/lib/storage';
import { getMsgClient } from '@/lib/stringsUtils';
import { trimData } from '@/lib/utils';
import ROUTER from '@/config/router';

/**
 * Standardized Error Response Parser
 */
export function parseError(messages: any) {
  if (messages) {
    if (Array.isArray(messages)) {
      return Promise.reject({ messages });
    }
    if (typeof messages === 'object' && messages.message) {
      const msgArray = Array.isArray(messages.message) ? messages.message : [messages.message];
      return Promise.reject({ messages: msgArray, ...messages });
    }
    return Promise.reject({ messages: [messages] });
  }
  return Promise.reject({ messages: ['Server quá tải hoặc không phản hồi.'] });
}

/**
 * Standardized Body / Response Parser
 */
export function parseBody(response: AxiosResponse) {
  const resData = response.data;
  const status = Number(response?.status);

  // 204 No Content is standard HTTP success for DELETE / PATCH
  if (status === 204) {
    return { success: true };
  }

  if (status >= 500) {
    notice({
      msg: 'Hệ thống đang tạm thời gián đoạn. Xin vui lòng trở lại sau hoặc thông báo với ban quản trị để được hỗ trợ',
      isSuccess: false,
    });
    return parseError(resData?.messages || 'Lỗi hệ thống máy chủ');
  }

  if (status < 200 || status >= 300) {
    notice({
      msg: `Hệ thống xảy ra lỗi. Xin vui lòng trở lại sau hoặc thông báo với ban quản trị để được hỗ trợ (SC${status})`,
      isSuccess: false,
    });
    return parseError(resData?.messages || `Mã lỗi HTTP: ${status}`);
  }

  if (status >= 200 && status < 300) {
    // Check embedded status codes (e.g. { StatusCode: 401 } or { statusCode: 401 })
    if (resData?.StatusCode === 401 || resData?.statusCode === 401) {
      deleteStorage(STORAGE.TOKEN);
      deleteStorage(STORAGE.ADMIN_TOKEN);
      if (typeof window !== 'undefined') {
        notice({ msg: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.', isSuccess: false });
        window.location.replace(ROUTER.LOGIN);
      }
      return Promise.reject({ messages: ['Unauthorized session'] });
    }

    if (resData?.Status === -2) return resData; // Mã/dữ liệu đã tồn tại
    if (resData?.Status === 0) return resData;  // Success custom status

    // Handle user message in object
    if (resData?.Status !== -1 && resData?.Status !== 69 && resData?.Object) {
      notice({
        msg: getMsgClient(typeof resData.Object === 'string' ? resData.Object.replace('[MessageForUser]', '') : resData.Object),
        isSuccess: false,
      });
    }

    if (resData?.Status !== 1 && resData?.Object) {
      return {
        ...resData,
        object: getMsgClient(resData.Object),
      };
    }

    return resData;
  }

  return parseError(resData?.messages);
}

/**
 * Resolve Base API URL dynamically
 * In browser: default to relative '/api' (proxied through next.config.mjs to avoid CORS)
 * In server-side/build: default to BACKEND_URL
 */
const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    return (window as any).env?.API_ROOT || process.env.NEXT_PUBLIC_API_URL || '/api';
  }
  return process.env.BACKEND_URL || 'http://localhost:3001/api/v1';
};

/**
 * Main Axios Instance
 */
const instance: AxiosInstance = axios.create({
  baseURL: getBaseURL(),
  timeout: 60000,
});

/**
 * Request Interceptor
 */
instance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Auto trim request data if object or string
    if (config.data) {
      config.data =
        config.data instanceof FormData || config.data instanceof Blob
          ? config.data
          : trimData(config.data);
    }

    // Resolve Authorization Token: User token or Admin token
    const userToken = getStorage(STORAGE.TOKEN);
    const adminToken = getStorage(STORAGE.ADMIN_TOKEN);
    const token = userToken || adminToken;

    if (token) {
      const authVal = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      if (config.headers && typeof config.headers.set === 'function') {
        config.headers.set('Authorization', authVal);
      } else {
        (config.headers as any)['Authorization'] = authVal;
      }
    }

    // Set Dynamic Base URL if changed
    if (!config.baseURL) {
      config.baseURL = getBaseURL();
    }

    // Set Accept Language
    const currentLang = getStorage(STORAGE.LANGUAGE) || 'vi';
    if (config.headers && typeof config.headers.set === 'function') {
      config.headers.set('Accept-Language', currentLang);
    } else {
      (config.headers as any)['Accept-Language'] = currentLang;
    }

    return config;
  },
  (error: any) => Promise.reject(error),
);

/**
 * Response Interceptor
 */
instance.interceptors.response.use(
  (response: AxiosResponse) => parseBody(response),
  (error: AxiosError<any>) => {
    if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
      notice({
        msg: 'Hệ thống đang tạm thời gián đoạn do quá thời gian chờ (Timeout). Xin vui lòng thử lại sau!',
        isSuccess: false,
      });
    } else if (error.code === 'ERR_NETWORK') {
      notice({
        msg: 'Hệ thống đang bị gián đoạn, vui lòng kiểm tra lại đường truyền internet!',
        isSuccess: false,
      });
    } else if (error.response) {
      const status = Number(error.response.status);

      if (status === 401) {
        deleteStorage(STORAGE.TOKEN);
        deleteStorage(STORAGE.ADMIN_TOKEN);
        notice({
          msg: 'Phiên làm việc đã kết thúc. Vui lòng đăng nhập lại.',
          isSuccess: false,
        });
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          const redirectPath = window.location.pathname.startsWith('/admin') ? ROUTER.ADMIN_LOGIN : ROUTER.LOGIN;
          setTimeout(() => {
            window.location.href = redirectPath;
          }, 800);
        }
      } else if (status === 403) {
        notice({
          msg: 'Bạn không có quyền thực hiện thao tác này (403 Forbidden).',
          isSuccess: false,
        });
      } else if (status === 404) {
        notice({
          msg: 'Không tìm thấy tài nguyên yêu cầu trên máy chủ (404 Not Found).',
          isSuccess: false,
        });
      } else if (status >= 500) {
        notice({
          msg: 'Hệ thống đang tạm thời gián đoạn. Xin vui lòng trở lại sau hoặc thông báo với ban quản trị để được hỗ trợ.',
          isSuccess: false,
        });
      } else {
        const errorMsg = error.response.data?.message || `Hệ thống xảy ra lỗi (SC${status})`;
        notice({
          msg: getMsgClient(errorMsg),
          isSuccess: false,
        });
      }

      return parseError(error.response.data);
    } else if (typeof error.response === 'undefined') {
      notice({
        msg: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại mạng hoặc dịch vụ backend.',
        isSuccess: false,
      });
    } else {
      notice({
        msg: 'Hệ thống đang tạm thời gián đoạn. Xin vui lòng trở lại sau.',
        isSuccess: false,
      });
    }

    return Promise.reject(error);
  },
);

export default instance;

/**
 * File Download Utility
 */
export const httpGetFile = (path = '', optionalHeader = {}) =>
  instance({
    method: 'GET',
    url: path,
    responseType: 'blob',
    headers: { ...optionalHeader },
  });

/**
 * File Upload Utility with Progress Tracking
 */
export const httpUploadFile = (
  url: string,
  formData: FormData,
  onUploadProgress?: (percent: number) => void,
) =>
  instance({
    method: 'POST',
    url,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onUploadProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onUploadProgress(percent);
      }
    },
  });
