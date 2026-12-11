import DBConnection from "@/Config/DBconfig";
import { NextRequest, NextResponse } from "next/server";
import userModel from "@/Models/userModel";
import crypto from "crypto"

export async function POST(request: NextRequest) {
  try {
    await DBConnection();
    const reqBody = await request.json();

    const { token } = reqBody;
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    const user = await userModel.findOne({
      verifyToken: hashedToken,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json({ message: "Invalid Token" }, { status: 500 });
    }

    user.isverified = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();

    return NextResponse.json({
      message: "EMAIL VERIFIES",
      success: true,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
