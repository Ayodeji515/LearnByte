import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const path = request.nextUrl.pathname;
  const isProtectedRoute = path.startsWith("/student") || path.startsWith("/instructor") || path.startsWith("/admin");
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    if (isProtectedRoute) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Role routing & protection
  if (!user && (path.startsWith("/student") || path.startsWith("/instructor") || path.startsWith("/admin"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (user && isProtectedRoute) {
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    const role = profile?.role;
    if (!role) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "?error=profile";
      return NextResponse.redirect(url);
    }
    const isAdmin = role === "admin";
    const isInstructor = role === "instructor" || isAdmin;
    const allowed = path.startsWith("/admin") ? isAdmin : path.startsWith("/instructor") ? isInstructor : role === "student";

    if (!allowed) {
      const url = request.nextUrl.clone();
      url.pathname = isAdmin ? "/admin" : isInstructor ? "/instructor" : "/student";
      url.search = "";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

