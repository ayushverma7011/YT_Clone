import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', credentials);
      // Store JWT token for subsequent API calls
      localStorage.setItem('token', res.data.token); 
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
      window.location.reload(); // Refresh to update Navbar state
    } catch (err) {
      alert("Invalid Credentials", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      <div className="max-w-md w-full bg-white border border-gray-300 p-8 rounded-lg shadow-sm">
        <div className="text-center mb-8">
          <img src="/youtube-logo.png" alt="YouTube" className="h-6 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold">Sign in</h2>
          <p className="text-gray-600 mt-2">to continue to YouTube</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
            onChange={(e) => setCredentials({...credentials, email: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            required
          />
          
          <div className="flex justify-between items-center mt-6">
            <Link to="/signup" className="text-blue-600 font-medium text-sm hover:underline">
              Create account
            </Link>
            <button 
              type="submit" 
              className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 transition"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;