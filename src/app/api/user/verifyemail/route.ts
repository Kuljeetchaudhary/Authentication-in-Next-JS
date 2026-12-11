import DBConnection from "@/Config/DBconfig";
import { NextRequest, NextResponse } from "next/server";
import userModel from "@/Models/userModel";

DBConnection();
export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    

    const { token } = reqBody;

   

    const user = await userModel.findOne({
      verifyToken: token,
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
