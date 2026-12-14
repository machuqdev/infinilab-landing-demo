export function getAdminAuthHeaders(contentType?: string): Record<string, string> {
  const headers: Record<string, string> = {}
  if (contentType) headers['Content-Type'] = contentType
  if (typeof window !== 'undefined') {
    const token =
      localStorage.getItem('infinilab_admin_token') ||
      localStorage.getItem('infinilab_auth_token') ||
      sessionStorage.getItem('infinilab_auth_token')
    if (token) {
      headers['Authorization'] = token.startsWith('Bearer ') ? token : `Bearer ${token}`
    }
  }
  return headers
}

export function getUserAuthHeaders(contentType?: string): Record<string, string> {
  const headers: Record<string, string> = {}
  if (contentType) headers['Content-Type'] = contentType
  if (typeof window !== 'undefined') {
    const token =
      sessionStorage.getItem('infinilab_auth_token') ||
      localStorage.getItem('infinilab_auth_token') ||
      localStorage.getItem('infinilab_admin_token')
    if (token) {
      headers['Authorization'] = token.startsWith('Bearer ') ? token : `Bearer ${token}`
    }
  }
  return headers
}
