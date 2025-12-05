import prisma from "@/lib/db"
import { NextResponse } from "next/server"

export async function PUT(req: Request, {params}: {params:{id:string}}){
    const body = await req.json()
    const paramss = await params
    console.log("body data b", body);
    console.log(params,"params");
    
    
    const updated = await prisma.feedbackForm.update({
        where: {id: Number(paramss.id)},
        data:{
            title: body.title,
            description: body.description,
            semester: body.semester == "" ? null : Number(body.semester),
            questions: body.questions,
        }
    })
    return NextResponse.json(updated)
}


export async function DELETE(_: Request, {params}: {params: {id: string}}){
    const paramss = await params
    await prisma.feedbackForm.delete(
        {where:{id:Number(paramss.id)}
    }
    )
    return NextResponse.json({ok: true})
}