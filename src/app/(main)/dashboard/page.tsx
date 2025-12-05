"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";

const Page = () => {
  const router = useRouter();

  // feedback form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [semester, setSemester] = useState("")
  const [questions, setQuestions] = useState(["", "", "", ""]);

  const goToRegister = () => {
    router.push("/register"); // change to your actual register route
  };

  const handleCreateFeedback = async (e: FormEvent<HTMLElement>) => {
    e.preventDefault();
    try {
      console.log({ title, description, semester, questions });

      const res = await fetch("/api/feedbackform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, semester, questions }),
      });

      const data = await res.json();
      console.log("res.ok:", res.ok, "data:", data);

      if (!res.ok) {
        console.log("error", data);
        return;
      }
      setDescription("")
      setTitle("")
      setQuestions(["", "", "", ""])
      setSemester("")

    } catch (error) {
      console.log("error", error);
    }
  };

  const handleQuestionChange = (index: number, value: string) => {
    const updated = [...questions];
    updated[index] = value;
    setQuestions(updated);
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [...prev, ""]);
  };

  const handleRemoveQuestion = (index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };


  // list of existing forms
  type FeedbackForm = {
    id: number;
    title: string;
    description: string;
    semester: number | null;
    questions: string[];
  };

  const [forms, setForms] = useState<FeedbackForm[]>([])
  const [selectedForm, setSelectedForm] = useState<FeedbackForm | null>(null)

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSemester("");
    setQuestions(["", "", "", ""]);
    setSelectedForm(null);
  };

  const fetchForms = async () => {

    try {
      const res = await fetch("/api/feedbackform")
      const data = await res.json()
      setForms(data)

    } catch (error) {
      console.log("fetch error", error);

    }
  }
  useEffect(() => {

    fetchForms()
  }, [])



  const handleupdate = async () => {
    if (!selectedForm) return

    try {
      const res = await fetch(`/api/feedbackform/${selectedForm.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description, semester, questions })
        }
      )
      const data =  res.json()
      console.log(data, "body data");
      
      if (!res.ok) {
        console.log("update error", await res.json());
        return

      }

      await fetchForms()
      resetForm()

    } catch (error) {
      console.log("update error", error);

    }
  }

  const handleDelete = async () => {
    if (!selectedForm) return

    try {
      const res = await fetch(`/api/feedbackform/${selectedForm.id}`,
        { method: "DELETE" }
      )

      if (!res.ok) {
        console.log("delete error", await res.json());
        return

      }

      await fetchForms()
      resetForm()
    } catch (error) {
      console.log("delete error", error);

    }
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Top bar with Register button on right */}
      <header className="w-full flex justify-between items-center px-8 py-4 shadow-sm bg-white">
        <h1 className="text-lg font-semibold text-gray-800">
          Admin Panel
        </h1>
        <button
          type="button"
          onClick={goToRegister}
          className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium text-sm shadow hover:bg-blue-700 hover:shadow-md transition"
        >
          Register
        </button>
      </header>

      {/* Centered feedback form */}
      <main className="flex items-start justify-center px-4 py-10">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT: create / edit form */}
          <div className="bg-white rounded-xl shadow-lg px-8 py-8">
            <h2 className="text-2xl font-semibold mb-2 text-center text-gray-800">
              {selectedForm ? "Edit Feedback Form" : "Create Feedback Form"}
            </h2>
            <p className="text-sm text-gray-500 mb-6 text-center">
              Fill in the details below to {selectedForm ? "update" : "generate"} a feedback form.
            </p>

            <form onSubmit={handleCreateFeedback} className="space-y-5">
              {/* title */}
              <div>
                <label
                  htmlFor="title"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Enter form title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* description */}
              <div>
                <label
                  htmlFor="description"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  rows={2}
                  placeholder="Enter form description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* semester */}
              <div>
                <label
                  htmlFor="semester"
                  className="block mb-1 text-sm font-medium text-gray-700"
                >
                  Semester
                </label>
                <input
                  id="semester"
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Enter semester (e.g., 3rd Semester)"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                />
              </div>

              {/* questions */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Questions
                  </span>
                  <button
                    type="button"
                    onClick={handleAddQuestion}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    + Add question
                  </button>
                </div>

                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {questions.map((q, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <textarea
                        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        rows={2}
                        placeholder={`Question ${index + 1}`}
                        value={q}
                        onChange={(e) =>
                          handleQuestionChange(index, e.target.value)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(index)}
                        className="mt-1 text-red-500 font-bold px-2 hover:text-red-600"
                        title="Remove question"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                {!selectedForm && (
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white font-semibold py-2.5 rounded-md shadow hover:bg-green-700 hover:shadow-md transition"
                  >
                    Create
                  </button>
                )}

                {selectedForm && (
                  <>
                    <button
                      type="button"
                      onClick={handleupdate}
                      className="flex-1 bg-blue-600 text-white font-semibold py-2.5 rounded-md shadow hover:bg-blue-700 hover:shadow-md transition"
                    >
                      Update
                    </button>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="flex-1 bg-red-600 text-white font-semibold py-2.5 rounded-md shadow hover:bg-red-700 hover:shadow-md transition"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex-1 border border-gray-300 text-gray-700 font-semibold py-2.5 rounded-md hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>

            </form>
          </div>

          {/* RIGHT: list of existing forms */}
          <div className="bg-white rounded-xl shadow-lg px-6 py-6">
            <h2 className="text-lg font-semibold mb-3">Existing Feedback Forms</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {forms.map((form) => (
                <button
                  key={form.id}
                  type="button"
                  onClick={() => {
                    setSelectedForm(form);
                    setTitle(form.title);
                    setDescription(form.description);
                    setSemester(form.semester ? String(form.semester) : "");
                    setQuestions(form.questions || []);
                  }}
                  className="w-full text-left border rounded-md px-3 py-2 hover:bg-gray-50"
                >
                  <div className="font-medium">{form.title}</div>
                  <div className="text-xs text-gray-500 line-clamp-1">
                    {form.description}
                  </div>
                </button>
              ))}
              {forms.length === 0 && (
                <p className="text-sm text-gray-500">No forms created yet.</p>
              )}
            </div>
          </div>
        </div>
      </main>

    </div>

  );
};

export default Page;
