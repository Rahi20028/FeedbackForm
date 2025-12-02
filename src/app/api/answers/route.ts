import prisma from "@/lib/db"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"




// export async function GET(req: Request){

//     try {
//         const {searchParams}= new URL(req.url)
//         const semesterParam = searchParams.get("semester")
//         const semester = semesterParam? Number(semesterParam) : undefined
        




//         const forms = await prisma.answers.findMany({

//             where: semester
//             ? {student : {semester}}
//             :{},
//             include:{
                
               
//                 student:{
//                     select:{
//                         name:true,
//                         semester:true,
                        
//                     }
//                 },
//                 feedbackform:{
//                     select:{
//                         title:true,
//                     }
//                 }
                
//             },
//             orderBy:{id: "desc"}
//         })
//         return NextResponse.json(forms)
//     } catch (error) {
//         console.error("get answers error", error);
//         return NextResponse.json(
//             {error: "failed to load answers"},
//             {status: 500}

//         )
        
//     }
// }



export async function POST(req: Request) {
    try {
        const {answers, feedbackformId} = await req.json()
        const cookieStore = cookies()
        const cookieId = (await cookieStore).get("id")?.value
        const studentId = cookieId ? Number(cookieId) : undefined
    
        
        if(!studentId || !feedbackformId || !Array.isArray(answers) || answers.length === 0){
            return NextResponse.json(
                {error: "fields are required in ans"},
                {status: 400}
            )
        }

        const record = await prisma.answers.upsert({
            where:{
                feedbackformId_studentId :{
                    feedbackformId,
                    studentId,
                },
            },
            update:{
                answers,
            },
            create: {
                answers,
                studentId,
                feedbackformId,
            },
        })

        return NextResponse.json(record, {status:201})
    } catch (error) {
        console.error("POST /api/answers error", error);
    return NextResponse.json(
      { error: "Failed to save answers" },
      { status: 500 }
    );
    }
}