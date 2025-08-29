import beeImage from "./assets/bee-image.jpeg";
import { Link, useNavigate,} from "react-router-dom";
import { motion as Motion} from "framer-motion";

import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { app } from "./firebase";



function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const auth = getAuth(app);
  const navigate = useNavigate();
  const [success, setSuccess] = useState("");


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Password do not match");
      return;
    }
    try { 
      const userCredential = await createUserWithEmailAndPassword (auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      setSuccess("Oh wow, Registration success!")
      setError("");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err){
      setError(err.message);
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#FFF5E6] items-center justify-center">
      <Motion.div
          initial={{ opacity: 0, y:30 }}
          animate={{ opacity: 1, y:0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.2 }}
          className="flex h-screen w-screen bg-[#FFF5E6] items-center justify-center"
      >
        <div className="flex w-full max-w-4xl bg-transparent">
          <div className="hidden md:block w-1/2 bg-gray-300 rounded-l-lg shadow-lg overflow-hidden">
            <img
              src={beeImage}
              alt="Bee"
              className="w-full h-full object-cover"
            />
        </div>
          <div className="flex w-full md:w-1/2 flex-col bg-white p-8 rounded-r-lg shadow-lg">
            <h1 className="mt-4 text-2xl text-center font-gilroy font-bold text-[#353330] tracking-wide">
              Sign Up
            </h1>
            <form onSubmit={handleSubmit}>
              <div className="mt-8 flex justify-center w-full text-sm">
                <div className="w-full max-w-sm">
                  <label className="block mb-2 font-aileron text-[#353330] tracking-wide">
                    Name:
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full p-3 border border-[#6B7184] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EDA20A] focus:border-none"
                  />
                </div>
              </div>
              <div>
                <div className="mt-4 flex justify-center w-full text-sm">
                    <div className="w-full max-w-sm">
                    <label className="block mb-2 font-aileron text-[#353330] tracking-wide">
                        Email:
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full p-3 border border-[#6B7184] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EDA20A] focus:border-none"
                    />
                    </div>
                </div>
              </div>
              <div className="mt-4 flex justify-center w-full text-sm">
                <div className="w-full max-w-sm">
                  <label className="block mb-2 font-aileron text-[#353330] tracking-wide">
                    Password:
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full p-3 border border-[#6B7184] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EDA20A] focus:border-none"
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-center w-full text-sm">
                <div className="w-full max-w-sm">
                  <label className="block mb-2 font-aileron text-[#353330] tracking-wide">
                    Confirm Password:
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e=> setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className="w-full p-3 border border-[#6B7184] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EDA20A] focus:border-none"
                  />
                </div>
              </div>
              {error && (
                <div className="text-red-500 flex mt-5 w-full max-w-sm mx-auto">
                  {error}
                </div>
              )}
              <div className="mt-7 flex justify-center w-full">
                <button className="w-full max-w-sm rounded-lg bg-[#EDA20A] active:bg-[#FFC050] transition-colors duration-150">
                  <span className="text-white font-gilroy font-bold text-base tracking-wider py-2.5 block">
                    Sign Up
                  </span>
                </button>
              </div>
              <div className="mt-8 flex justify-center w-full">
                <span className="text-sm font-aileron text-[#353330] tracking-wide">
                  Have an account?{' '}
                  <Link
                    to="/login"
                    className="text-[#EDA20A] hover:text-[#FFC050] transition-colors duration-150">
                      Sign In Here
                  </Link>
                </span>
                {success && (
                  <div className="fixed top-10 left-1/2 -translate-x-1/2 bg-[#EDA20A] text-white font-gilroy font-black tracking-widest px-8 py-4 rounded-lg shadow-lg z-40">
                    {success}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </Motion.div>
    </div>
  )
}

export default RegisterPage;
