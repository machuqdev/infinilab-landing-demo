/**
 * String utilities & message parser for Infinilab
 */

export function getMsgClient(rawMsg: any): string {
  if (!rawMsg) return 'Đã xảy ra lỗi không xác định.';
  if (typeof rawMsg !== 'string') {
    if (typeof rawMsg === 'object' && rawMsg.message) {
      return getMsgClient(rawMsg.message);
    }
    return String(rawMsg);
  }

  // Remove system flags like [MessageForUser]
  const cleaned = rawMsg.replace(/\[MessageForUser\]/g, '').trim();

  // Common error translation dictionary
  const dictionary: Record<string, string> = {
    Unauthorized: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại.',
    Forbidden: 'Bạn không có quyền truy cập tài nguyên này.',
    'Not Found': 'Không tìm thấy thông tin yêu cầu.',
    'Bad Request': 'Dữ liệu yêu cầu không hợp lệ.',
    'Internal Server Error': 'Lỗi máy chủ nội bộ. Vui lòng thử lại sau.',
    'Network Error': 'Lỗi kết nối mạng, vui lòng kiểm tra lại đường truyền internet.',
    'timeout of 60000ms exceeded': 'Quá thời gian kết nối (Timeout). Vui lòng thử lại.',
  };

  return dictionary[cleaned] || cleaned;
}

export function truncateString(str: string, maxLength: number = 100): string {
  if (!str || str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}...`;
}
