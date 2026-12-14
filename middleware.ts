import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Decode JWT payload on the edge safely without third-party libs
 */
function parseJwtRole(token?: string): { isAdmin: boolean; roleId?: number; roleName?: string; userId?: string | number } {
  if (!token) return { isAdmin: false }
  try {
    const parts = token.split('.')
    if (parts.length < 2) return { isAdmin: false }
    const base64Url = parts[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const decoded = atob(base64)
    const payload = JSON.parse(decoded)
    if (payload?.exp && Number(payload.exp) * 1000 < Date.now()) {
      return { isAdmin: false }
    }
    const roleId = Number(payload?.role?.id)
    const roleName = String(payload?.role?.name || '').toLowerCase()
    const isAdmin = roleId === 1 || roleName === 'admin'
    return { isAdmin, roleId, roleName, userId: payload?.id }
  } catch {
    return { isAdmin: false }
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const userToken =
    request.cookies.get('infinilab_auth_token')?.value ||
    request.cookies.get('infinilab_user_token')?.value
  const adminToken = request.cookies.get('infinilab_admin_token')?.value

  // Kiem tra token hien tai cua he thong
  const activeToken = adminToken || userToken
  const { isAdmin } = parseJwtRole(activeToken)

  // 1. Demo mode: redirect any /admin route back to home
  if (pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 2. Phan quyen khu vuc Ho so ung vien (/profile/...)
  if (pathname.startsWith('/profile')) {
    if (!activeToken) {
      const userLoginUrl = new URL('/login', request.url)
      userLoginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(userLoginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/profile/:path*',
    '/admin/:path*',
  ],
}
