import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from 'framer-motion'
import axios from 'axios'
import { toast } from 'react-toastify'

const Logn = () => {
  const [state, setState] = useState('Login')
  const { showLogin, setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler =async (e) => {
    e.preventDefault();

    try{
      if(state === 'Login'){
        const {data} = await axios.post(backendUrl + '/api/user/login', {email, password})

        if(data.success){
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
        }else{
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })

        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
        } else {
          toast.error(data.message)
        }
      }

    }catch(error){
      toast.error(error.response?.data?.message || error.message)
    }
  }

  if (!showLogin) return null

  return (
    <div className='fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center px-4'>
      <motion.form onSubmit={onSubmitHandler}
      initial={{opacity:0.2, y:50}}
      transition={{duration:0.3}}
      whileHover={{opacity:1,y:0}}
      viewport={{once:true}}
      className='relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-sm text-gray-700'>
        <button
          type='button'
          onClick={() => setShowLogin(false)}
          className='absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl leading-none'
        >
          &times;
        </button>

        <h2 className='text-3xl font-semibold text-center text-gray-800'>
          {state}
        </h2>
        <p className='text-center text-gray-500 mt-1'>
          Welcome back! Please sign in to continue
        </p>

        <div className='mt-6 space-y-4'>
          {state === 'Sign Up' && (
            <div className='border border-gray-200 rounded-md px-3 py-2 flex items-center gap-2'>
              <img src={assets.user_icon} alt='' className='w-4 h-4 opacity-50' />
              <input onChange={e => setName(e.target.value)} value={name}
              type='text' placeholder='Full Name' className='outline-none w-full' />
            </div>
          )}

          <div className='border border-gray-200 rounded-md px-3 py-2 flex items-center gap-2'>
            <img src={assets.email_icon} alt='' className='w-4 h-4 opacity-50' />
            <input onChange={e => setEmail(e.target.value)} value={email} type='email' placeholder='Email Id' className='outline-none w-full' />
          </div>

          <div className='border border-gray-200 rounded-md px-3 py-2 flex items-center gap-2'>
            <img src={assets.lock_icon} alt='' className='w-4 h-4 opacity-50' />
            <input onChange={e => setPassword(e.target.value)} value={password}  type='password' placeholder='Password' className='outline-none w-full' />
          </div>
        </div>

        <p className='text-blue-600 text-sm mt-3 cursor-pointer w-fit'>
          Forgot password?
        </p>

        <button
          type='submit'
          className='w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-full text-base'
        >
          {state === 'Login' ? 'login' : 'create account'}
        </button>

        {state === 'Login' ? (
          <p className='text-center mt-4 text-gray-600'>
            Don't have an account?{' '}
            <span
              onClick={() => setState('Sign Up')}
              className='text-blue-600 cursor-pointer'
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className='text-center mt-4 text-gray-600'>
            Already have an account?{' '}
            <span
              onClick={() => setState('Login')}
              className='text-blue-600 cursor-pointer'
            >
              Login
            </span>
          </p>
        )}
      </motion.form>
    </div>
  )
}

export default Logn