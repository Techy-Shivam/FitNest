import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from '../assets/logo.png'
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { authDataContext } from "../context/ContextApi";
import axios from "axios";
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import google from '../assets/google.png'
import { userDataContext } from "../context/UserContext";

const Login = () => {
  const navigate = useNavigate();

  const [show, setshow] = useState(false)
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    let {getCurrentUser}=useContext(userDataContext)
    let {url}=useContext(authDataContext)

    const handleLogin=async(e)=>{
        e.preventDefault()
       try {
    const response = await axios.post(
      url + "/api/auth/login",
      { email, password },
      { withCredentials: true }
    );
    console.log(response.data);
    getCurrentUser()
    navigate("/")

    if (response.data.success) {
      toast.success("Login successful 🎉");
      navigate("/"); // redirect after login
    } else {
      toast.error(response.data.message || "Invalid credentials");
    }
  } catch (error) {
    if (error.response) {
      // Backend sent a specific error
      toast.error(error.response.data.message || "Login failed");
    } else {
      toast.error("Server error. Please try again.");
    }
    console.log(error);
  }
    }

const googleLogin=async()=>{
    try {
        const result = await signInWithPopup(auth,provider) 
        let user=result.user
        let name=user.displayName;
        let email=user.email
        const response=await axios.post(url + "/api/auth/googlelogin",{name,email},{withCredentials:true})
        console.log(response.data);
        getCurrentUser()
        navigate("/")
    } catch (error) {
        console.log(error);
    }
}


  return (
    <div className="min-h-screen bg-gray-100 px-4 flex flex-col">

      <header className="w-full px-6 py-4 ">
        <div className="max-w-8xl mx-auto flex items-center">
          <img
             src={logo}  
            alt="FitNest Logo"
            className="h-13 w-auto"
          />
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <header className="text-center mb-6">
            <h1
              id="login-heading"
              className="text-2xl font-bold text-gray-900 sm:text-3xl"
            >
              Sign in
            </h1>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Welcome back. We've missed you.
            </p>
          </header>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e)=>setemail(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                />
            </div>

            <div className="relative">
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your password"
                value={password}
                onChange={(e)=>setpassword(e.target.value)}
                required
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              />
                {show && <IoEyeOutline className="absolute w-[20px] h-[20px] cursor-pointer bottom-2.5 right-5" onClick={()=>setshow(prev=>!prev)}   
                              />}
                {!show && <IoEyeOffOutline className="absolute w-[20px] h-[20px] cursor-pointer bottom-2.5 right-5" onClick={()=>setshow(prev=>!prev)}/>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
            >
              Sign in
            </button>
          </form>
        <div className="flex items-center my-6">
        <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">or</span>
            <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <button
            onClick={googleLogin}
            className="w-full flex font-medium items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
            >
        <img src={google} alt="" className="w-[20px]"/>Sign in with Google
        </button>
          

          <p className="text-center text-gray-600 text-sm mt-6">
            Need an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
