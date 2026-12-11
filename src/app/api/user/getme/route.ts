import { NextRequest, NextResponse } from "next/server";
import { JWTverifyToken } from "@/Helpers/verifyJwt";
import DBConnection from "@/Config/DBconfig";
import userModel from "@/Models/userModel";

export async function GET(request: NextRequest) {
  try {
    await DBConnection();

    const token = request.cookies.get("Token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Token not found" }, { status: 401 });
    }

    const decoded: any = await JWTverifyToken(token);

    const user = await userModel.findById(decoded.id).select("-password");

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error:any) {
    return NextResponse.json(
      { message: "Unauthorized request",error },
      { status: 401 },
    );
  }
}