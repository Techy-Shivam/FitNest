import { Link, useNavigate } from "react-router-dom";
import google from '../assets/google.png'
import logo from '../assets/logo.png'
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { authDataContext } from "../context/ContextApi";
import axios from 'axios'
import toast from "react-hot-toast";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/Firebase";
import { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";

const Register = () => {
    const navigate = useNavigate();

    const [show, setshow] = useState(false)
    let { url } = useContext(authDataContext)
    const [name, setname] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    let {userdata,getCurrentUser}=useContext(userDataContext)

    const handleSignUp = async (e) => {
        e.preventDefault()
        try {
            const result = await axios.post(url + '/api/auth/register', { name, email, password }, { withCredentials: true })
            console.log(result.data);
            getCurrentUser()
            if (result.data.success) {
                toast.success("Login successful!");
                navigate("/");
            } else {
                toast.error(result.data.message || "Invalid credentials");
            }
        }
        catch (error) {
    if (error.response) {
        toast.error(error.response.data.message || "Register failed");
    } else {
        toast.error("Server error. Please try again.");
    }
    console.log(error);
}
    }

const googleSignUp=async()=>{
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

            <header className="w-full py-4">
                <div className="max-w-8xl mx-auto flex items-center">
                    <img
                        src={logo}
                        alt="FitNest Logo"
                        className="h-13  "
                    />
                </div>
            </header>

            {/* 🔹 Auth Card Centered */}
            <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                    <header className="text-center mb-6">
                        <h1
                            id="signup-heading"
                            className="text-2xl font-bold text-gray-900 sm:text-3xl"
                        >
                            Create Account
                        </h1>
                        <p className="text-gray-600 mt-2 text-sm sm:text-base">
                            Join us and start your journey.
                        </p>
                    </header>

                    <form onSubmit={handleSignUp} className="space-y-5">
                        <div>
                            <label
                                htmlFor="signup-name"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Full Name
                            </label>
                            <input
                                id="signup-name"
                                name="name"
                                type="text"
                                placeholder="Enter Your Name..."
                                value={name}
                                onChange={(e) => setname(e.target.value)}
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="signup-email"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Email
                            </label>
                            <input
                                id="signup-email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setemail(e.target.value)}
                                required
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            />
                        </div>

                        <div className="relative">
                            <label
                                htmlFor="signup-password"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Password
                            </label>
                            <input
                                id="signup-password"
                                name="password"
                                type={show ? "text" : "password"}
                                placeholder="Your password"
                                value={password}
                                onChange={(e) => setpassword(e.target.value)}
                                required
                                className="w-full px-4 relative py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
                            />
                            {show && <IoEyeOutline className="absolute w-[20px] h-[20px] cursor-pointer bottom-2.5 right-5" onClick={() => setshow(prev => !prev)}
                            />}
                            {!show && <IoEyeOffOutline className="absolute w-[20px] h-[20px] cursor-pointer bottom-2.5 right-5" onClick={() => setshow(prev => !prev)} />}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition"
                        >
                            Sign Up
                        </button>
                    </form>

                    <div className="flex items-center my-6">
                        <div className="flex-grow h-px bg-gray-300"></div>
                        <span className="px-3 text-gray-500 text-sm">or</span>
                        <div className="flex-grow h-px bg-gray-300"></div>
                    </div>

                    <button
                        onClick={googleSignUp}
                        className="w-full flex font-medium items-center justify-center gap-3 border border-gray-300 rounded-lg py-2.5 hover:bg-gray-100 transition"
                    >
                        <img src={google} alt="" className="w-[20px]" />Sign in with Google
                    </button>

                    <p className="text-center text-gray-600 text-sm mt-6">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-600 font-medium hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
