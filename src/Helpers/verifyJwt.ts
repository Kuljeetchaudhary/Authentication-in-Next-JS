import JWT from "jsonwebtoken"
import { NextRequest, NextResponse } from "next/server";

export async function JWTverifyToken(token: any) {
    try {
     return JWT.verify(token, process.env.JWT_SECRET_KEY!);
     } catch (err) {
        throw new Error("Invalid or expired token");

    }
    
}