import prisma from "@/lib/db";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";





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

export async function GET(){

try {
    const forms = await prisma.feedbackForm.findMany({
        orderBy:{title:"desc"}
    })
    return NextResponse.json(forms)
} catch (error) {
    console.log("error:", error);
    return NextResponse.json(
        {message: "server error"},
        {status: 500}
    )
    
}
}

