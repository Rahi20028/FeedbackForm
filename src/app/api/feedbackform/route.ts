import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";


export async function GET(){
    try {
        const cookieStore = cookies()
        const studentId =  (await cookieStore).get("id")?.value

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


        // const forms = await prisma.feedbackForm.findMany({
        //     select:{
        //         id:true,
        //         title: true,
        //         description:true,
        //         semester:true,
        //         questions: true,
        //     },
        //     orderBy:{id: "desc"}
        // })
        return NextResponse.json(sameSemester)
    } catch (error) {
        console.error("get feedbackform error", error);
        return NextResponse.json(
            {error: "failed to load feedbackform"},
            {status: 500}

        )
        
    }
}


export async function POST(req: Request){
    try {
        const { title, description, semester, questions } = await req.json()
        console.log("questions field:", title, description,semester, questions );

        if(!title || !description || !Array.isArray(questions) || !questions ){
            return NextResponse.json(
                {message : "enter all fields of questions"},{status:500}
            )
        }
         const parsedSemester =
    semester === undefined || semester === null || semester === ""
      ? null
      : Number(semester);


        const feedbackForm = await prisma.feedbackForm.create({
            data:{
                title,
                description,
                semester: parsedSemester,
                questions,
            }
        }) 
        return NextResponse.json(
            {
                id: feedbackForm.id,
                title:feedbackForm.title,
                description: feedbackForm.description,
                semester: feedbackForm.semester,
                questions: feedbackForm.questions
            }
        )

        
    } catch (error) {
        console.log("error:", error);
        return NextResponse.json(
            {message: "server error"}
        )
        
    }
}