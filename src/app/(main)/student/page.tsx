"use client"

import { FormEvent, useEffect, useState } from "react"

type FeedbackForm = {
  id: number
  title: string
  description: string
  questions: string[]
}

type SelectedForm = FeedbackForm | null

const StudentPage = ({ studentId }: { studentId: number }) => {
  const [forms, setForms] = useState<FeedbackForm[]>([])
  const [selectedForm, setselectedForm] = useState<SelectedForm>(null)
  const [answers, setAnswers] = useState<string[]>([])




  // load list of feedback forms - titles
  useEffect(() => {
    const fetchForms = async () => {
      try {
        const res = await fetch("/api/student")
        const data: FeedbackForm[] = await res.json()
        setForms(data)
      } catch (error) {
        console.log("error loading form", error);

      } 
    }
    fetchForms()
  }, [])

  console.log("forms", forms);


  // handle selected forms
  const handleSelectForm = async (formId: number) => {
    try {
      const checkRes = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          feedbackformId: formId,
          answers: [0],
        }),
      })

      const checkData = await checkRes.json()

      if (checkData.alreadySubmitted) {
        alert("You have already submitted this form")
        return
      }

      const res = await fetch(`/api/student/${formId}`)
      if (!res.ok) {
        alert("Failed to load form")
        return
      }

      const data: FeedbackForm = await res.json()
      setselectedForm(data)
      setAnswers(Array(data.questions.length).fill(""))

    } catch (error) {
      console.log("error loading form details", error)
      alert("Something went wrong")
    }
  }


  const handleAnswerChange = (index: number, value: string) => {
    const updated = [...answers]
    updated[index] = value
    setAnswers(updated)
  }

  // submit answers

  const handleSubmitAnswers = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          studentId,
          feedbackformId: selectedForm?.id,

        })
      })

      const data = await res.json()
      if (!res.ok) {
        console.error("error saving answers", data);
        return

      }

      alert("Answers submitted successfully")
      setselectedForm(null)
      setAnswers([])
    } catch (error) {
      console.log("error submitting answers", error);

    }
  }
  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* Left: list of forms */}
      <aside className="w-full md:w-1/3 lg:w-1/4 border-r bg-white">
        <h2 className="text-lg font-semibold px-4 py-3 border-b bg-gray-50">
          Feedback Forms
        </h2>

        <ul className="divide-y">
          {forms.map((form) => (
            <li
              key={form.id}
              className={`px-4 py-3 cursor-pointer text-sm flex items-center justify-between transition
            ${selectedForm?.id === form.id
                  ? "bg-blue-50 text-blue-700 font-semibold"
                  : "hover:bg-gray-100 text-gray-700"
                }`}
              onClick={() => handleSelectForm(form.id)}
            >
              <span className="truncate">{form.title}</span>
            </li>
          ))}

          {forms.length === 0 && (
            <li className="px-4 py-3 text-sm text-gray-500">
              No feedback forms available.
            </li>
          )}
        </ul>
      </aside>

      {/* Right: selected form with questions & answers */}
      <main className="flex-1 p-6 lg:p-8">
        {!selectedForm && (
          <p className="text-sm text-gray-600">
            Select a feedback form from the left to answer.
          </p>
        )}

        {selectedForm && (
          <div className="max-w-2xl bg-white rounded-xl shadow-md px-6 py-6">
            <h3 className="text-xl font-semibold mb-1 text-gray-900">
              {selectedForm.title}
            </h3>

            {selectedForm.description && (
              <p className="text-sm text-gray-600 mb-5">
                {selectedForm.description}
              </p>
            )}

            <form onSubmit={handleSubmitAnswers} className="space-y-4">
              {selectedForm.questions.map((q, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {`Q${index + 1}. ${q}`}
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    rows={3}
                    placeholder="Write your answer..."
                    value={answers[index] || ""}
                    onChange={(e) => handleAnswerChange(index, e.target.value)}
                  />
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-green-600 text-white font-semibold py-2.5 rounded-md shadow hover:bg-green-700 hover:shadow-md transition"
              >
                Submit Answers
              </button>
            </form>
          </div>
        )}
      </main>
    </div>

  );
};

export default StudentPage 