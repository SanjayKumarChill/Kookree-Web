import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

function resolveLocale(request: NextRequest) {
  const param = request.nextUrl.searchParams.get("lang");
  if (param === "zh" || param === "en") return param;
  return request.cookies.get("kookree-lang")?.value === "zh" ? "zh" : "en";
}

export async function middleware(request: NextRequest) {
  const locale = resolveLocale(request);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-kookree-locale", locale);
  requestHeaders.set("x-kookree-path", request.nextUrl.pathname);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.cookies.set("kookree-lang", locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isAdmin = path.startsWith("/admin");
  const isLogin = path === "/admin/login";

  if (isAdmin && !isLogin && !user) {
    const login = request.nextUrl.clone();
    login.pathname = "/admin/login";
    login.searchParams.set("next", path);
    const redirect = NextResponse.redirect(login);
    redirect.cookies.set("kookree-lang", locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return redirect;
  }

  if (isLogin && user) {
    const next = request.nextUrl.clone();
    next.pathname = "/admin";
    next.search = "";
    const redirect = NextResponse.redirect(next);
    redirect.cookies.set("kookree-lang", locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
