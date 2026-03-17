import axios from 'axios';
import React, { useState } from 'react'
import { Navigate, redirect, replace, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../services/api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


  const handleSubmit = () => {
    const payload = {
      email: email,
      password: password
    }

    axios.post(API_BASE_URL + '/auth/login', payload)
      .then((res) => {
        const data = res.data;
        localStorage.setItem("token", JSON.stringify(data.token || data.access_token));
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        console.log("Login Successful", res);

        // Role-based redirection
        const role = data.user?.role?.toLowerCase() || '';

        if (role === 'admin') {
          navigate('/admin');
        } else if (role === 'patient') {
          navigate('/patient');
        } else if (role === 'receptionist') {
          navigate('/receptionist');
        } else if (role === 'doctor') {
          navigate('/doctor');
        } else {
          // Fallback if role is not recognized or not available
          navigate('/dashboard');
        }
      })
      .catch((err) => {
        console.log("Login Failed", err);
      });
  }



  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">

        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">
          Log-in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">

        <div>
          <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
            Enter your Email here...
          </label>
          <div className="mt-2">
            <input
              id="username"
              name="username"
              type="text"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block mt-2 text-sm/6 font-medium text-gray-900">
            Enter your Password here...
          </label>

          <div className="mt-2">
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
        </div>

        <div>
          <button
            onClick={handleSubmit}
            className="flex w-full mt-5 justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-slate-700 shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login