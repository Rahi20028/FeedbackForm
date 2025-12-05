import prisma from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET(req: Request){

    try {
        const {searchParams}= new URL(req.url)
        const semesterParam = searchParams.get("semester")
        const semester = semesterParam? Number(semesterParam) : undefined
        




        const forms = await prisma.answers.findMany({

            where: semester
            ? {student : {semester}}
            :{},
            
            include:{
                
               
                student:{
                    select:{
                        name:true,
                        semester:true,
                        
                    }
                },
                feedbackform:{
                    select:{
                        title:true,
                    }
                }
                
            },
            orderBy:{id: "desc"}
        })
        return NextResponse.json(forms)
    } catch (error) {
        console.error("get answers error", error);
        return NextResponse.json(
            {error: "failed to load answers"},
            {status: 500}

        )
        
    }
}
