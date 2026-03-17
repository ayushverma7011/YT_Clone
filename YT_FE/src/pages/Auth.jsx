import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserCircle, Mail, Lock, User } from 'lucide-react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUserRedux } from '../../store/slice/userSlice';


const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loginUser = async(requiredObj)=>{
    try{
      const response = await axios.post("/api/user/login", requiredObj);
      console.log(response?.data?.user?.channelName)
      dispatch(setUserRedux({
        channelName : response?.data?.user?.channelName,
        email : response?.data?.user?.email,
        id : response?.data?.user?.id
      }))
      navigate("/");
      console.log(response);
    }catch(error){
      console.error(error)
    }
  }

  const handleSignupUser = async(requiredObj)=>{
    try{
      const response = await axios.post("/api/user/signUp", requiredObj);
      console.log(response?.data?.user?.channelName)
      dispatch(setUserRedux({
        channelName : response?.data?.user?.channelName,
        email : response?.data?.user?.email,
        id : response?.data?.user?.id
      }))
      navigate("/");
      console.log(response);
    }catch(error){
      console.error(error)
    }
  } 

  // 1. Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError(''); // Clear error when user types
  };

  // 2. Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple Validation
    if (!formData.email || !formData.password || (!isLogin && !formData.username)) {
      setError('Please fill in all fields');
      return;
    }

    if(isLogin){
      const requiredObj = {
        email : formData?.email,
        password : formData?.password,
      }

    loginUser(requiredObj);
    }else{
      const requiredObj = {
        channelName : formData?.username,
        email : formData?.email,
        password : formData?.password,
      }

    handleSignupUser(requiredObj);
    }

  };


  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center p-4">
      <div className="w-full max-w-[450px] bg-[#0f0f0f] border border-gray-800 rounded-2xl p-8 md:p-10">
        
        {/* Logo & Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-600 p-2 rounded-lg mb-4">
             <UserCircle size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            {isLogin ? 'Sign in' : 'Create Account'}
          </h1>
          <p className="text-gray-400 mt-2">to continue to YouTube</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Signup only field: Username */}
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-500" size={20} />
              <input
                type="text"
                name="username"
                placeholder="Channel name"
                value={formData.username}
                onChange={handleChange}
                className="w-full bg-transparent border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-blue-500 outline-none transition"
              />
            </div>
          )}

          {/* Email Field */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-500" size={20} />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-blue-500 outline-none transition"
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-500" size={20} />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-transparent border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:border-blue-500 outline-none transition"
            />
          </div>

          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-full transition duration-200"
            >
              {isLogin ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </form>

        {/* Toggle between Login and Signup */}
        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-400 text-sm font-medium hover:underline"
          >
            {isLogin ? "Create account" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;