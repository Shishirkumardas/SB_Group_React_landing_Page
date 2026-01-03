"use client";

import { Button, Typography } from "@material-tailwind/react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-secondary ">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        <div className="flex items-center space-x-2"> {/* or use gap-2 instead of space-x-2 */}
  <img 
    src="/image/logo.jpg" 
    className="w-6 md:w-8 lg:w-12 h-auto" 
    alt="Healthcare" 
  />
  <Typography variant="h6" className="text-white">
    SB Group
  </Typography>
</div>


        <div className="hidden md:flex gap-8 text-gray-5hidden md:flex items-center space-x-8 text-gray-200 font-medium text-sm00">
          <a className="hover:text-white transition" href="#">Home</a>
          <a className="hover:text-white" href="#">Projects</a>
          <a className="hover:text-white" href="#">Sister Concern</a>
          <a className="hover:text-white" href="#">About us</a>
          <a className="hover:text-white" href="#">Contact</a>
        </div>

        <div className="flex gap-4">
        <a
          href="http://localhost:3001/login"
          className="px-4 py-2 border rounded"
        >
          Login
        </a>

        <a
          href="http://localhost:3001/signup"
          className="px-4 py-2 bg-white text-black rounded"
        >
          Sign Up
        </a>
      </div>
      </div>
    </nav>
  );
}
