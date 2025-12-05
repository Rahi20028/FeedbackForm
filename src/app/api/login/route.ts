import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const Admin_name = "rahi";
  const Admin_password = "rahi28";

  try {
    const { email, password } = await req.json();

    if (email === Admin_name && password === Admin_password) {
        
      const response= NextResponse.json({
        message: "login successfully",
        role: "ADMIN",
      });

      
      response.cookies.set("role", "ADMIN", {
        httpOnly: false,
        path: "/",
      })

      return response
    }


    //  find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ message: "invalid credentials" });
    }

    // password check

    if (user?.password !== password) {
      return NextResponse.json(
        { message: "invalid credentials" },
        { status: 401 }
        
      );
    }
    // get role from db
    const role = user?.role.toUpperCase();

    const response = NextResponse.json({
      message: "login successful",
      role,
      username: user?.email,
      
    });
    
    
      response.cookies.set("role", role,{
        httpOnly: false,
        path: "/",
      })
       response.cookies.set("id", String(user.id),{
        httpOnly: false,
        path: "/",
      })

    return response;
  } catch (error) {
    return NextResponse.json({ message: "fail to login" });
  }
}
