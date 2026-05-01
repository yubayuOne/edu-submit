import { type NextRequest, NextResponse } from "next/server"
import { updateSession } from "@/lib/supabase/proxy"

export async function proxy(request: NextRequest) {
  // 🔹 WAJIB: pakai updateSession saja
  const response = await updateSession(request)

  const pathname = request.nextUrl.pathname

  // 🔐 hanya proteksi route tertentu (tanpa cek supabase lagi)
  const isProtected =
    pathname.startsWith("/dashboard") || pathname.startsWith("/admin")

  // 🔥 ambil cookie langsung
  const hasSession =
    request.cookies.get("sb-access-token") ||
    request.cookies.get("sb:token")

  if (!hasSession && isProtected) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return response
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/signup",
  ],
}