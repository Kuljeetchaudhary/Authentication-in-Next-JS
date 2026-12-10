import { NextResponse } from "next/server";

export  async function GET() {
  try {
    const response = NextResponse.json({
      message: "Login Successfully",
      success: true,
    });
    response.cookies.set("Token", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      {
        ERROR: err,
      },
      { status: 500 },
    );
  }
}
