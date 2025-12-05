"use client";

import { useEffect, useState } from 'react'

const page =  () => {
  const [semester, setSemester] = useState<number | null>(null)
  const [forms, setForms] = useState<any[]>([])
   const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<any[]>([])
 const [selectedQue, setSelectedQue] = useState<number |null>(null)
  const [answers, setAnswers]= useState<any[]>([])
// list of forms
 const handleSemesterClick = (sem: number) => {
  setSemester(sem);
  setSelectedFormId(null);
  setQuestions([]);
  setSelectedQue(null);
  setAnswers([]);

  
};

useEffect(() => {
  if (semester === null) {
    setForms([]);
    return;
  }

  const fetchForms = async () => {
    const res = await fetch(`/api/principal/formname?semester=${semester}`);
    const data = await res.json();
    setForms(data);
  };

  fetchForms();
}, [semester]);

  //  list of questions
const handleFormClick = async (formId: number)=>{
  setSelectedQue(null)
  setSelectedFormId(formId)
}
useEffect(()=>{
  const questions = async()=>{
    if(!selectedFormId) return
    const res = await fetch(`/api/principal/formname?formId=${selectedFormId}`)
    const data = await res.json()
    setQuestions(data.questions ?? [])
  }
  questions()
  
},[selectedFormId])

// list of answers 
const handleQuestionClick = async(index:number)=>{
 setSelectedQue(index)
} 
useEffect(() => {
  const fetchAnswers = async () => {
    if (!selectedFormId || selectedQue === null) return;
    const res = await fetch(`/api/principal/answers?formId=${selectedFormId}`);
    const data = await res.json();
    setAnswers(data);
  };
  fetchAnswers();
}, [selectedFormId, selectedQue]);

 return (
  <div className="p-4 font-sans">
    <h1 className="text-2xl font-semibold mb-4">Hello Principal</h1>

    <div className="grid grid-cols-4 gap-4">
      {/* Column 1: Semesters */}
      <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 min-h-[300px]">
        <h2 className="text-lg font-semibold mb-2">Semesters</h2>
        <ul className="space-y-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
            <li
              key={sem}
              className={`px-3 py-2 rounded-md border text-sm cursor-pointer transition
              ${
                semester === sem
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-800 border-gray-200 hover:bg-gray-100"
              }`}
              onClick={() => handleSemesterClick(sem)}
            >
              Semester {sem}
            </li>
          ))}
        </ul>
      </div>

      {/* Column 2: Feedback Forms */}
      <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 min-h-[300px]">
        <h2 className="text-lg font-semibold mb-2">Feedback Forms</h2>
        {semester === null ? (
          <p className="text-sm text-gray-500">Select a semester</p>
        ) : forms.length === 0 ? (
          <p className="text-sm text-gray-500">No forms found</p>
        ) : (
          <ul className="space-y-2">
            {forms.map((form) => (
              <li
                key={form.id}
                className={`px-3 py-2 rounded-md border text-sm cursor-pointer transition
                ${
                  selectedFormId === form.id
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-800 border-gray-200 hover:bg-gray-100"
                }`}
                onClick={() => handleFormClick(form.id)}
              >
                {form.title}
              </li>
            ))}
          </ul>
        )}
      </div>

{/* Column 3: Questions */}
<div className="border border-gray-200 rounded-lg p-3 bg-gray-50 min-h-[300px]">
  <h2 className="text-lg font-semibold mb-2">Questions</h2>
  {selectedFormId === null ? (
    <p className="text-sm text-gray-500">Select a form</p>
  ) : questions.length === 0 ? (
    <p className="text-sm text-gray-500">No questions found</p>
  ) : (
    <ul className="space-y-2">
      {questions.map((q: string, index: number) => (
        <li
          key={index}
          className={`px-3 py-2 rounded-md border text-sm cursor-pointer transition
            ${
              selectedQue === index
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-800 border-gray-200 hover:bg-gray-100"
            }`}
          onClick={() => handleQuestionClick(index)}  // use index
        >
          <span className="font-semibold mr-2">{index + 1}.</span>
          {q}
        </li>
      ))}
    </ul>
  )}
</div>



      {/* Column 4: Answers (placeholder for now) */}
     <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 min-h-[300px]">
  <h2 className="text-lg font-semibold mb-2">Answers</h2>

  {selectedQue === null ? (
    <p className="text-sm text-gray-500">Select a question</p>
  ) : answers.length === 0 ? (
    <p className="text-sm text-gray-500">No answers found</p>
  ) : (
    <ul className="space-y-2">
      {answers.map((row, i) => {
        const arr = row.answers || []
        const ans = arr[selectedQue]        // index match
        if (ans == null) return null
        return (
          <li
            key={i}
            className="px-3 py-2 rounded-md border border-gray-200 bg-white text-sm"
          >
            {ans}
          </li>
        )
      })}
    </ul>
  )}
</div>


    </div>
  </div>
);

}

export default page
