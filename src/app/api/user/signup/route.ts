import mongoose from "mongoose"
import userModel from "@/Models/userModel";
import bcrypt from "bcrypt";
import DBConnection from "@/Config/DBconfig";
import { NextRequest, NextResponse } from "next/server";
import { sendMail } from "@/Helpers/Nodemailer";

export async function POST(request: NextRequest) {
  try {
    //first connect DB
    await DBConnection();

    //get data from request body
    const signUpBody = await request.json();

    const { username, email, password } = signUpBody;
    console.log(signUpBody);

    if (!username || !email || !password) {
      return NextResponse.json(
        { message: "All feilds are required" },
        { status: 400 },
      );
    }

    //check if user already exists
    const user = await userModel.findOne({ email });
    if (user) {
      return NextResponse.json({
        message: "User Already exists with this Email",
      });
    }

    // hashing the password
    const salt = await bcrypt.genSalt(10);
    const Hashedpassword = await bcrypt.hash(password, salt);

    // create user
    const new_user = await userModel.create({
      username,
      email,
      password: Hashedpassword,
    });

    //snd email
    await sendMail({email,emailType:"VERIFY",userId:new_user._id})

    //send success responese

    return NextResponse.json(
      { message: "User registered successfully " },
      { status: 201 },
    );

  } catch (err) {
    console.log("OOPS SOME ERROR OCCURED", err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}
