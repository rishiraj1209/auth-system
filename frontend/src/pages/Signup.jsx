import React from 'react'
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import API from '../api.js';

const registerSchema = z.object({
    username:z.string().min(3,'username must be of atleast length 3').max(20,'username lenght must not be greater than 20'),
    email:z.email("Invalid email address"),
    password:z.string().min(6,"Password must be of length 6")
})

const Signup = () => {
    const {register, handleSubmit, formState:{errors}} = useForm({
        resolver:zodResolver(registerSchema)
    })

    const navigate = useNavigate();

    const onSubmit = async (data)=>{
        try {
          const response = await API.post('/signup',data);
          console.log(response.data)
          navigate('/dashboard');
        } catch (err) {
          console.error(err.response?.data?.msg);
          alert(err.response?.data?.msg || 'signup failed');
        }
    }
  return (
    <div className='flex flex-col items-center min-h-screen py-20 bg-neutral-200 max-w-4xl mx-auto'>
        <h1 className='font-bold bg-clip-text text-transparent bg-linear-to-r from-slate-800 via-slate-600 to-slate-400 text-4xl mb-10'>Signup to Dashboard</h1>
      <form className='border border-slate-500 flex flex-col p-8 rounded-xl shadow-sm shadow-black bg-neutral-100' onSubmit={handleSubmit(onSubmit)}>
        {/* username */}
        <input className={`outline-0 border ${errors.username?'border-red-500':'border-slate-500'} px-4 py-1 rounded-lg shadow-sm mb-2`} {...register('username')} placeholder='Enter your username' />
        {errors.username && (<p className=' text-red-500 text-shadow-sm text-center'>{errors.username.message}</p>)}

        {/* email */}
        <input className={`outline-0 border ${errors.email?'border-red-500':'border-slate-500'} px-4 py-1 rounded-lg shadow-sm mb-2 mt-4`} {...register('email')} placeholder='Enter your email'/>
        {errors.email && (<p className=' text-red-500 text-shadow-sm text-center'>{errors.email.message}</p>)}

        {/* password */}
        <input className={`outline-0 border ${errors.password?'border-red-500':'border-slate-500'} px-4 py-1 rounded-lg shadow-sm mb-2 mt-4`} {...register('password')} placeholder='Enter your password'/>
        {errors.password && (<p className=' text-red-500 text-shadow-sm text-center'>{errors.password.message}</p>)}

        <button className='bg-neutral-700 text-white font-medium border border-black px-8 py-2 rounded-xl shadow-[4px_4px_0px_black] cursor-pointer hover:shadow-[2px_2px_0px_black] active:shadow-none transition-all duration-200 mt-4' type="submit">Signup</button>

        <p className='mt-4'>Already have an account ? <Link className='text-indigo-500 font-medium text-shadow-sm' to='/login'>login</Link></p>
      </form>
    </div>
  )
}

export default Signup
