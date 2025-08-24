import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin')) {
    // TODO: check session/JWT for role==='admin'. For MVP, allow.
    return NextResponse.next()
  }
}

export const config = { matcher: ['/admin/:path*'] }
