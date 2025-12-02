import prisma from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET(req: Request){
    const {searchParams} = new URL(req.url)
    const formIdParams = searchParams.get("formId")
    const formId = searchParams ? Number(formIdParams) : undefined


    if(formIdParams){
        const answer = await prisma.answers.findMany({
            where:{feedbackformId: formId},
         select:{
            answers:true,
         }

        })
        return NextResponse.json(answer)
    }
}