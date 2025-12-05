import prisma from "@/lib/db"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(){
    try {
        const studentId =  (await cookies()).get("id")?.value

        if(!studentId){
            return NextResponse.json(
                {error:"student id is missing"},
                {status: 400}
            )
        }
        const student = await prisma.user.findUnique({
            where:{id:Number(studentId)}
        })

        const sameSemester = await prisma.feedbackForm.findMany({
            where:{semester:Number(student?.semester)},
            select:{
                id:true,
                title:true
            }
        })


       
        return NextResponse.json(sameSemester)
    } catch (error) {
        console.error("get feedbackform error", error);
        return NextResponse.json(
            {error: "failed to load feedbackform"},
            {status: 500}

        )
        
    }
}