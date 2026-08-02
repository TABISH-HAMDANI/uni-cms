import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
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

    // Calling getUser() is required — it refreshes the session token and writes
    // updated cookies onto supabaseResponse.
    const { data: { user }, error } = await supabase.auth.getUser()

    const { pathname } = request.nextUrl
    const isProtected = pathname.startsWith('/dashboard')

    // On network/rate-limit errors do NOT redirect — just pass the request
    // through so the page can handle it gracefully.
    if (error && error.status !== 400) {
        return supabaseResponse
    }

    if (!user && isProtected) {
        return redirectWith(request, '/login', supabaseResponse)
    }

    // Always return supabaseResponse — it carries the refreshed session cookies.
    return supabaseResponse
}

/**
 * Creates a redirect response and copies the refreshed auth cookies from
 * supabaseResponse onto it so the session doesn't break across the redirect.
 */
function redirectWith(
    request: NextRequest,
    destination: string,
    supabaseResponse: NextResponse,
): NextResponse {
    const url = request.nextUrl.clone()
    url.pathname = destination
    url.search = ''
    const response = NextResponse.redirect(url)
    supabaseResponse.cookies.getAll().forEach(({ name, value, ...options }) =>
        response.cookies.set(name, value, options)
    )
    return response
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}