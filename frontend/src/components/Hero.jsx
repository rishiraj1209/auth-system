import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='flex flex-col items-center min-h-screen py-20 bg-neutral-200 max-w-4xl mx-auto'>
      <h1 className='font-bold bg-clip-text text-transparent bg-linear-to-r from-slate-800 via-slate-600 to-slate-400 text-4xl mb-10'>Welcome to my Authentication System</h1>
      <div className='flex gap-10'>
        <Link to='/login'><button className='bg-neutral-700 text-white font-medium border border-black px-8 py-2 rounded-xl shadow-[4px_4px_0px_black] cursor-pointer hover:shadow-[2px_2px_0px_black] active:shadow-none transition-all duration-200'>Login</button></Link>
        <Link to='/signup'><button className='bg-neutral-200 text-neutral-700 font-medium border border-black px-8 py-2 rounded-xl shadow-[4px_4px_0px_black] cursor-pointer hover:shadow-[2px_2px_0px_black] active:shadow-none transition-all duration-200'>Signup</button></Link>
      </div>
    </div>
  )
}

export default Hero
