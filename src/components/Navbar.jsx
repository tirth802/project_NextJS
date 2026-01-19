"use client"

import Link from "next/link"
import { useState } from "react"

const Navbar = () => {
    const[isLogin,setIsLogin]=useState(false)
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md text-black">
      <div className="text-xl font-bold">
        <Link href="/">MyBrand</Link>
      </div>

      <div className="flex gap-6 font-medium">
        <Link href="/" className="hover:text-blue-600">Home</Link>
        
        {/* If Logged In, show Dashboard and Logout */}
        {isLogin ? (
          <>
            <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>
            <button 
              onClick={() => setIsLogin(false)}
              className="text-red-500 hover:text-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          /* If NOT Logged In, show Login and Sign Up */
          <>
            <Link href="/login" className="hover:text-blue-600">Login</Link>
            <Link 
              href="/signup" 
              className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar