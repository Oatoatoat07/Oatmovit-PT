import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // Public routes — no auth needed
  const publicRoutes = ['/', '/login', '/register', '/api/auth']
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route))

  if (!user && !isPublicRoute) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = '/login'
    return NextResponse.redirect(loginUrl)
  }

  if (user) {
    // Fetch role from profiles
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    const role = profile?.role

    // Client trying to access trainer portal
    if (role === 'client' && pathname.startsWith('/trainer')) {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }

    // Trainer trying to access client portal
    if (role === 'trainer' && (
      pathname.startsWith('/dashboard') ||
      pathname.startsWith('/workout') ||
      pathname.startsWith('/checkin') ||
      pathname.startsWith('/progress') ||
      (pathname.startsWith('/messages') && !pathname.startsWith('/trainer'))
    )) {
      return NextResponse.redirect(new URL('/trainer/dashboard', request.url))
    }

    // Client onboarding check
    if (role === 'client' && !pathname.startsWith('/onboarding')) {
      const { data: clientProfile } = await supabase
        .from('client_profiles')
        .select('onboarding_completed')
        .eq('user_id', user.id)
        .single()

      if (clientProfile && !clientProfile.onboarding_completed) {
        return NextResponse.redirect(new URL('/onboarding', request.url))
      }
    }

    // Redirect logged-in user away from auth pages
    if (pathname === '/login' || pathname === '/register') {
      if (role === 'trainer') {
        return NextResponse.redirect(new URL('/trainer/dashboard', request.url))
      }
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icons|images|sw.js|manifest.json|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
