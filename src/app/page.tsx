import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <Link
        href="/login"
        className="inline-block px-8 py-3 rounded-md bg-blue-600 text-white text-base font-semibold shadow hover:bg-blue-700 hover:shadow-lg transition"
      >
        Login
      </Link>
    </div>

  )
}

export default page
