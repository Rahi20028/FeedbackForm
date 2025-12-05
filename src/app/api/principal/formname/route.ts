import prisma from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const semesterParam = searchParams.get("semester")
    const semester = searchParams ? Number(semesterParam) : undefined
    const formIdParams = searchParams.get("formId")
    const formId = searchParams ? Number(formIdParams) : undefined

    if (semesterParam) {
        const forms = await prisma.feedbackForm.findMany({
            where: { semester: Number(semester) },
            select: {
                id: true,
                title: true
            }
        })
        return NextResponse.json(forms)
    }

if (formId) {
    const form = await prisma.feedbackForm.findUnique({
        where: { id: Number(formId) },
        select: {
            
            questions: true,
        }

    })
    return NextResponse.json(form?? {questions : []})   
}

}