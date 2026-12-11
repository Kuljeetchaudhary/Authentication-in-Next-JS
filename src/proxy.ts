import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { JWTverifyToken } from "./Helpers/verifyJwt";

export async function proxy(request: NextRequest) {

    try {
      const token = request.cookies.get("Token")?.value;
      if (!token) {
        return NextResponse.json(
          { message: "Token not found" },
          { status: 401 },
        );
      }
      await JWTverifyToken(token);
      return NextResponse.next();
    } catch {
      return NextResponse.redirect(new URL("/frontend/signin", request.url));
    }
}
export const config = {
  matcher: ["/profile", "/logout", "/profile/:path","/verifygmail"],
};
