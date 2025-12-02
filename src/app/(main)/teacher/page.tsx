"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type AnswerLogItem = {
  id: number;
  student: { name: string; semester: number | null };
  feedbackform: { title: string };
};

const semesters = [1, 2, 3, 4, 5, 6,7,8]; 

const Page = () => {
  const router = useRouter();
  const [log, setLog] = useState<AnswerLogItem[]>([]);
  const [selectedSemester, setSelectedSemester] = useState<number | null>(null);

  const goToRegister = () => {
    router.push("/register");
  };

  const fetchLog = async (semester: number | null) => {
    try {
      const query = semester !== null ? `?semester=${semester}` : "";
      const res = await fetch(`/api/teacher${query}`);
      const data: AnswerLogItem[] = await res.json();
      setLog(data);
    } catch (err) {
      console.error("Error loading log", err);
    } 
  };

  useEffect(() => {
    fetchLog(null);
  }, []);

  const handleSemesterClick = (sem: number | null) => {
    setSelectedSemester(sem);
    fetchLog(sem);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-semibold text-gray-800">
          Teacher Dashboard
        </h1>
        <button
          type="button"
          onClick={goToRegister}
          className="px-4 py-2 rounded-md bg-blue-600 text-white font-medium text-sm shadow hover:bg-blue-700 hover:shadow-md transition"
        >
          Register
        </button>
      </header>

      {/* Main 2-column layout */}
      <main className="flex flex-1 max-w-6xl mx-auto w-full px-6 py-8 gap-6">
        {/* Left: semesters list */}
        <aside className="w-48 bg-white rounded-lg shadow p-4">
          <h2 className="text-sm font-semibold text-gray-800 mb-3">
            Semesters
          </h2>
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => handleSemesterClick(null)}
                className={`w-full text-left px-3 py-2 rounded text-sm ${
                  selectedSemester === null
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-100 text-gray-800"
                }`}
              >
                All
              </button>
            </li>
            {semesters.map((sem) => (
              <li key={sem}>
                <button
                  type="button"
                  onClick={() => handleSemesterClick(sem)}
                  className={`w-full text-left px-3 py-2 rounded text-sm ${
                    selectedSemester === sem
                      ? "bg-blue-600 text-white"
                      : "hover:bg-gray-100 text-gray-800"
                  }`}
                >
                  Semester {sem}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Right: submissions table */}
        <section className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Hello Teacher
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            Showing submissions
            {selectedSemester !== null
              ? ` for semester ${selectedSemester}.`
              : " for all semesters."}
          </p>

          <h3 className="text-xl font-semibold mb-3 text-gray-800">
            Submissions Log
          </h3>

          { log.length === 0 ? (
            <p className="text-sm text-gray-600 bg-white rounded-lg shadow px-4 py-3">
              No submissions found.
            </p>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b text-gray-700">
                      Student
                    </th>
                    <th className="px-4 py-2 border-b text-gray-700">
                      Semester
                    </th>
                    <th className="px-4 py-2 border-b text-gray-700">
                      Form
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {log.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-2 border-b text-gray-800">
                        {item.student.name}
                      </td>
                      <td className="px-4 py-2 border-b text-gray-700">
                        {item.student.semester ?? "-"}
                      </td>
                      <td className="px-4 py-2 border-b text-gray-700">
                        {item.feedbackform.title}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Page;
