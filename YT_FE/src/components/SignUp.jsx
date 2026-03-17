import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Endpoint logic for your Node.js backend
      await axios.post('http://localhost:5000/api/auth/register', formData);
      alert("Registration Successful! Please Login.");
      navigate('/login');
    } catch (err) {
      alert("Error registering user", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white border border-gray-300 p-8 rounded-lg shadow-sm">
        <div className="text-center mb-8">
          <img src="/youtube-logo.png" alt="YouTube" className="h-6 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold">Create your Account</h2>
          <p className="text-gray-600 mt-2">to continue to YouTube</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-3 py-2 border border-gray-300 rounded focus:border-blue-500 outline-none"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
          
          <div className="flex justify-between items-center mt-6">
            <Link color="primary" to="/login" className="text-blue-600 font-medium text-sm hover:underline">
              Sign in instead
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

export default SignUp;