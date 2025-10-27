'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const SignupPage = () => {
  const router = useRouter()

  const [user, setUser] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [buttonDisabled, setButtonDisabled] = useState(true)
  const [loading, setLoading] = useState(false)

  const onSignUp = async () => {
    try {
      setLoading(true)
      const response = await axios.post('/api/users/signup', user)
      console.log('Signup success:', response.data)
      toast.success('Signup successful!')
      router.push('/login')
    } catch (error: any) {
      console.log('Signup failed:', error)
      toast.error(error.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const allFieldsFilled =
      user.username.trim() && user.email.trim() && user.password.trim()
    setButtonDisabled(!allFieldsFilled)
  }, [user])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl text-black font-bold mb-6 text-center">Sign Up</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 border border-gray-400 text-gray-800 placeholder-gray-500 bg-gray-50 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-400 text-gray-800 placeholder-gray-500 bg-gray-50 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-gray-400 text-gray-800 placeholder-gray-500 bg-gray-50 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          onClick={onSignUp}
          disabled={buttonDisabled || loading}
          className={`w-full bg-blue-500 text-white p-3 rounded font-semibold transition ${
            buttonDisabled || loading
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-blue-600'
          }`}
        >
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>

        <Link href="/login" className="text-blue-500 hover:underline mt-4 block text-center">
          Already have an account? Login
        </Link>
      </div>
    </div>
  )
}

export default SignupPage
