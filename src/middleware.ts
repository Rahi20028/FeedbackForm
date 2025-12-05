import { NextRequest, NextResponse } from "next/server";

// export const config = {
//     matcher:["/principal/:path*", "/teacher/:path*", "/student/:path*", "/dashboard/:path*"],

// }


export function middleware(req:NextRequest){
    const {pathname} = req.nextUrl
    console.log(pathname);
    
    const userId = req.cookies.get("id")?.value
    const role = req.cookies.get("role")?.value
    const rolee  = role?.toLowerCase()

    // if(!userId || !role){
    //     return NextResponse.redirect(new URL("/login", req.url))
    
    // }

    if(pathname.startsWith("/teacher") && role !== "TEACHER"){
        return NextResponse.redirect(new URL(`/${rolee}`,req.url) )
    }

     if(pathname.startsWith("/student") && role !== "STUDENT"){
        return NextResponse.redirect(new URL(`/${rolee}`,req.url) )
    }

     if(pathname.startsWith("/principal") && role !== "PRINCIPAL"){
        return NextResponse.redirect(new URL(`/${rolee}`,req.url) )
    }

     if(pathname.startsWith("/dashboard") && role !== "ADMIN"){
        return NextResponse.redirect(new URL(`/${rolee}`,req.url) )
    }

    return NextResponse.next()
}