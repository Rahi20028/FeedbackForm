import prisma from "@/lib/db"
import { NextResponse } from "next/server"


export async function POST(req:Request){
    try {
        const {name, email, password,semester, role}= await req.json()
        console.log("fields", name, email, password,semester , role);
        

        if(!name || !email || !password || !role){
            return NextResponse.json(
                {message: "all fields are required"}
            )
        }

        const exists = await prisma.user.findUnique({
            where :{email}
        })
        if(exists){
            return NextResponse.json(
                {message : " email already registered"}
            )
        }
         const parsedSemester =
    semester === undefined || semester === null || semester === ""
      ? null
      : Number(semester);


        const user = await prisma.user.create({
            data:{
                name,
                email,
                password,
                semester: parsedSemester,
                role,
            }
        })

        return NextResponse.json(
            {
                id: user.id,
                name:user.name,
                email: user.email,
                role: user.role,
                semester: user?.semester,
            }
        )



    } catch (error) {
        console.error("error: ",  error);
        return NextResponse.json(
            {message:"server error"}
        )
    }
}