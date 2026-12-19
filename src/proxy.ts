import { isPortalHostname, portalHostname, requestHostname } from "@/lib/portal-host";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isPortalAppPath(pathname: string) {
  return pathname === "/portal" || pathname.startsWith("/portal/") || pathname === "/track" || pathname.startsWith("/track/");
}

export function proxy(request: NextRequest) {
  const host = requestHostname(request.headers.get("host"));
  const portalHost = portalHostname();
  if (!portalHost) return NextResponse.next();

  const { pathname, search } = request.nextUrl;

  if (isPortalHostname(host)) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/portal";
      return NextResponse.rewrite(url);
    }
    if (pathname === "/portal" || pathname.startsWith("/portal/")) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
    if (pathname === "/track" || pathname.startsWith("/track/")) {
      return NextResponse.next();
    }
    const home = request.nextUrl.clone();
    home.pathname = "/";
    home.search = "";
    return NextResponse.redirect(home);
  }

  if (isPortalAppPath(pathname)) {
    const dest = request.nextUrl.clone();
    dest.hostname = portalHost;
    dest.port = "";
    if (pathname === "/portal" || pathname.startsWith("/portal/")) {
      dest.pathname = "/";
      dest.search = search;
    }
    return NextResponse.redirect(dest);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icons/|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?)$).*)"],
};
