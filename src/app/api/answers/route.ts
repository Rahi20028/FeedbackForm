import prisma from "@/lib/db"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"





export async function POST(req: Request) {
    try {
        const { answers, feedbackformId } = await req.json()
        const cookieStore = cookies()
        const cookieId = (await cookieStore).get("id")?.value
        const studentId = cookieId ? Number(cookieId) : undefined


        if (!studentId || !feedbackformId || !Array.isArray(answers) || answers.length === 0) {
            return NextResponse.json(
                { error: "fields are required in ans" },
                { status: 400 }
            )
        }

        const existing = await prisma.answers.findFirst({
            where: { studentId, feedbackformId },
        });
        if (existing) {

            return NextResponse.json({ alreadySubmitted: !!existing }); 
        }

        const record = await prisma.answers.create({
            data: {
                answers,
                studentId,
                feedbackformId,
            },
        })


        return NextResponse.json(record, { status: 201 })
    } catch (error) {
        console.error("POST /api/answers error", error);
        return NextResponse.json(
            { error: "Failed to save answers" },
            { status: 500 }
        );
    }
}