import React, { useContext, useEffect, useState } from 'react'
import { assets} from '../assets/assets'
import { AppContext } from '../context/AppContext';
const Login = () => {
    const [state,setState] = useState('Login');
    useEffect(() =>{
        document.body.style.overflow= 'hidden';
        return () => {
            document.body.style.overflow= 'unset';
        }
    },[])

    function loginTrue() {
        setShowLogin(true);
        setState(true);
    }
    const {setShowLogin} = useContext(AppContext);

  return (
    <>
        <div className='absolute top-0 left-0 bottom-0 right-0 z-10 backdrop-blur-sm bg-black/30 flex items-center justify-center'>
            <form className='relative bg-white p-10 rounded-xl text-slate-500'>
                <h1 className='text-center text-2xl text-blue-700 font-medium'>{state}</h1>
                <p>Welcome back! Please {state} to continue.</p>
                {state!='Login' && <div className='flex items-center justify-center gap-3 py-2 mt-5 border px-6 rounded-full' >
                    <img src={assets.profile_icon} alt="" className='w-6' />
                    <input type="text" placeholder='FullName' required className='inline-block text-sm w-full outline-none border-0 rounded py-1 h-10 border-black/50'/>
                </div>}
                <div className='flex items-center justify-center gap-3 py-2 mt-5 border px-6 rounded-full'>
                    <img src={assets.email_icon} alt="" className='w-6' />
                    <input type="email" placeholder='Email' required className='inline-block text-sm w-full outline-none border-0 rounded py-1 h-10 border-black/50' id='email'/>
                </div>
                <div className='flex items-center justify-center gap-3 py-2 mt-3 border px-6 rounded-full'>
                    <img src={assets.lock_icon} alt="" className='w-6' />
                    <input type="password" placeholder='Password' required className='inline-block text-sm w-full outline-none border-0 rounded py-1 h-10 border-black/50'/>
                </div>
                {state!='SignUp' &&<p className='text-sm cursor-pointer text-blue-500 underline my-3 mx-3'>Forgot Password</p>}
                 <button className='bg-blue-600 w-full text-white my-4 py-2 rounded-full' onClick={loginTrue}>{state}</button>
                {state!='Login' &&<p className='mt-5 text-center cursor-pointer' >Have a account <span className=' cursor-pointer underline text-blue-600' onClick={()=>setState('Login')} >Sign in</span></p>}
               {state!='SignUp' && <p className='mt-5 text-center cursor-pointer'>Don't have an account <span onClick={()=>setState('SignUp')} className=' cursor-pointer underline text-blue-600' >Sign Up</span></p>}
                <img src={assets.cross_icon} className='absolute top-5 w-5 cursor-pointer right-10' alt="" onClick={()=>setShowLogin(false)}  />
            </form>
        </div>
    </>
  )
}

export default Login
