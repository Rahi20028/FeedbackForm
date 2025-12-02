import prisma from "@/lib/db"
import { NextResponse } from "next/server"

type Params = {params:{id:string}}

export async function GET(req:Request, {params}: Params){
    try {
        const resolvedParams = await params;
        const id = Number(resolvedParams.id)
        if(Number.isNaN(id)){
            return NextResponse.json({error:"invalid id"}, {status:400})
        }
        const form = await prisma.feedbackForm.findUnique({
            where: {id},
            select:{
                id:true,
                title:true,
                description:true,
                questions:true

            }
        })

        if(!form){
            return NextResponse.json({error:"form not found"}, {status:404})
        }
        return NextResponse.json(form)
    } catch (error) {
        console.error("GET /api/feedbackform/[id] error", error);
         return NextResponse.json(
      { error: "Failed to load feedback form" },
      { status: 500 }
    );
    }
}