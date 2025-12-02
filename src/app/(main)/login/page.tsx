"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";


const Page = () => {
  const [email, setemail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
 const router = useRouter()

    const  handleSubmit = async(e: FormEvent<HTMLElement>)=> {
      e.preventDefault();
    
      try {
        const res = await fetch("/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

         const data = await res.json()

  
        if(!res.ok){
          const error = await res.json()
          console.log(error.message || "failed to submit form");
          return
        }
  
        console.log("login api success", data);
        setemail("")
        setPassword("")

        if(data.role === "ADMIN"){
          router.push("/dashboard")

        } else if(data.role === "TEACHER"){
          router.push("/teacher")
        
        } else if(data.role === "PRINCIPAL"){
          router.push("/principal")
        }
        else if(data.role === "STUDENT"){
          router.push("/student ")
        }
        
        else{
          console.log("not admin");
          
        }


      } catch (error) {
        console.log("something went wrong", error);
        
      }
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-sm bg-white rounded-lg shadow-md px-6 py-8">
          <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block mb-1 text-sm font-medium text-gray-700"
              >
                email
              </label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter username"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                value={email}
                onChange={(e)=>
                    setemail(e.target.value)
                }
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="password"
                className="block mb-1 text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                value={password}
                onChange={(e)=>
                    setPassword(e.target.value)
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-medium py-2 rounded-md"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  
};

export default Page;
