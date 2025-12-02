"use client";
// import { cookies } from 'next/headers';
import React, { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { getCookie } from "cookies-next";
const page = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [semester, setSemester] = useState("")
  const [role, setRole] = useState("");
  const [userRole, setuserRole] = useState<string | null>(null);

  useEffect(() => {
    const cookieRole = getCookie("role")?.toString();
    if(typeof cookieRole === "string"){
          setuserRole(cookieRole);
          console.log("cookierole:", cookieRole);
          
    }
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLElement>) => {
    e.preventDefault();

    try {
      console.log({ name, email, password, role , semester});

      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role , semester}),
      });

      const data = await res.json();
      console.log("res.ok:", res.ok, "data:", data);

      if (!res.ok) {
        console.log("error", data);
        return;
      }

      console.log("registered user: ", data);
      alert("user created")
      setEmail("")
      setPassword("")
      setName("")
      setRole("")
      setSemester("")
    } catch (error) {
      console.log("error", error);
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg px-8 py-8">
  <h2 className="text-2xl font-semibold mb-2 text-center text-gray-900">
    Register User
  </h2>
  <p className="text-sm text-gray-500 mb-6 text-center">
    Create a new account by filling in the details below.
  </p>

  <form onSubmit={handleSubmit} className="space-y-4">
    <div>
      <label
        htmlFor="name"
        className="block mb-1 text-sm font-medium text-gray-700"
      >
        Name
      </label>
      <input
        id="name"
        type="text"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>

    <div>
      <label
        htmlFor="email"
        className="block mb-1 text-sm font-medium text-gray-700"
      >
        Email
      </label>
      <input
        id="email"
        type="email"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>

    <div>
      <label
        htmlFor="password"
        className="block mb-1 text-sm font-medium text-gray-700"
      >
        Password
      </label>
      <input
        id="password"
        type="password"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>

    <div>
      <label
        htmlFor="semester"
        className="block mb-1 text-sm font-medium text-gray-700"
      >
        Semester
      </label>
      <input
        id="semester"
        type="number"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="Enter semester"
        value={semester}
        onChange={(e) => setSemester(e.target.value)}
      />
    </div>

    <div>
      <label
        htmlFor="role"
        className="block mb-1 text-sm font-medium text-gray-700"
      >
        Role
      </label>
      <select
        id="role"
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="" disabled>
          Select role
        </option>

        {userRole === "ADMIN" && (
          <>
            <option value="PRINCIPAL">Principal</option>
            <option value="TEACHER">Teacher</option>
          </>
        )}

        {userRole === "TEACHER" && (
          <option value="STUDENT">Student</option>
        )}
      </select>
    </div>

    <button
      type="submit"
      className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-md shadow hover:bg-blue-700 hover:shadow-md transition"
    >
      Register
    </button>
  </form>
</div>
</div>
  );
};

export default page;
