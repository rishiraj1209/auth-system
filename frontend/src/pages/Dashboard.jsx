import React, { useEffect } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'


const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(()=>{
    const checkAuth = async()=>{
      try {
        await API.get('/dashboard');
      } catch (error) {
        navigate('/login');
      }
    };

    checkAuth();
  },[]);

  const handleLogout = async ()=>{
    await API.post('/logout');
    navigate('/');
  }
  return (
    <div className='flex flex-col justify-center min-h-screen items-center bg-neutral-200'>
      <p className='text-4xl font-semibold text-shadow-md'>Congrotulations !! You Passed the authentication.</p>
      <button onClick={handleLogout} className='mt-8 px-8 py-2 rounded-xl border bg-red-500 text-white font-medium border-black shadow-[4px_4px_0px_black] hover:shadow-[2px_2px_0px_black] active:shadow-none transition-all duration-300 cursor-pointer'>Logout</button>
    </div>
  )
}

export default Dashboard
