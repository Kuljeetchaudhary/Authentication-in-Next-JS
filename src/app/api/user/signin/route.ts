import userModel from "@/Models/userModel";
import bcrypt from "bcrypt";
import JWT from "jsonwebtoken";
import DBConnection from "@/Config/DBconfig";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

  try {
    await DBConnection();

    const userBody = await request.json();
    const { email, password } = userBody;

    if (!email || !password) {
      return NextResponse.json(
        { message: "email or password is required" },
        { status: 400 },
      );
    }
    const user = await userModel.findOne({ email });
    
    console.log(user)
    if (!user) {
      return NextResponse.json(
        { message: "Inavlid request user not found please register" },
        { status: 404 },
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
     console.log(isPasswordValid)
    if (!isPasswordValid) {
      return NextResponse.json(
        {
          message: "Invalid Credentials",
        },
        { status: 401 },
      );
      }
      if (!process.env.JWT_SECRET_KEY) {
        throw new Error("JWT_SECRET_KEY missing in .env");
      }
      console.log("LOGGED IN USER:", {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
      });

    const Token =  JWT.sign(
      {
        id: user._id,
        username: user.username,
      },

      process.env.JWT_SECRET_KEY as string,
      { expiresIn: "1d" },
    );

    const response = NextResponse.json(
      {
        message: "LOGIN SUCCESSFULL",
        success: true,
        user: {
          id: user._id.toString(),
          username: user.username,
          email: user.email,
        },
      },

      { status: 200 },
    );
    response.cookies.set("Token", Token, {
      httpOnly: true,
      secure: process.env.NODE_ENV == "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
    return response;
  } catch (error) {
    console.error("SIGNIN ERROR DETAILS:", error);
      return NextResponse.json(
        {
          message: error instanceof Error ? error.message : "Unknown error",
          success: false,
        },
        { status: 500 },
      );
  }
}
