import beeImage from "./assets/bee-image.jpeg";
import HivePlanFull from "./assets/hiveplan-full-logo.png";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion"; 

import { useState } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { app } from "./firebase";

function LoginPage() {
  const [email, setEmail] = useState("hiveplan@admin.com");
  const [password, setPassword] = useState("adminhiveplan");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const auth = getAuth(app);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setError("");
      navigate("/sidepanel", { replace: true }); 
    } catch (err) {
      setError(err.message || "Invalid email or password");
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
        <form className="flex w-full max-w-4xl bg-transparent" onSubmit={handleSubmit}>
            <div className="hidden md:block w-1/2 bg-gray-300 rounded-l-lg shadow-lg overflow-hidden">
              <img
                src={beeImage}
                alt="Bee"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex w-full md:w-1/2 flex-col bg-white p-8 rounded-r-lg shadow-lg">
              <div className="flex justify-center">
                <img src={HivePlanFull} alt="Hiveplan Full Logo" className="h-12 mt-3" />
              </div>
                <div className="mt-15 flex justify-center w-full text-sm">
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
                <div className="mt-6 flex justify-center w-full text-sm font-aileron">
                  <div className="w-full max-w-sm flex items-center">
                    <input
                      id="rememberme"
                      type="checkbox"
                      className="h-4 w-4 border-gray-300 rounded focus:ring-blue-500 checked:bg-[#EDA20A] checked:border-[#EDA20A]"
                    />
                    <label 
                      htmlFor="rememberme"
                      className="ml-2 block font-aileron text-[#353330]"
                      >
                        Remember Me
                      </label>
                  </div>
                </div>
                {error && (
                  <div className="text-red-500 flex justify-center mt-5 w-full max-w-sm mx-auto">
                    {error}
                  </div>
                )}
                <div className="mt-6 flex justify-center w-full">
                  <button className="w-full max-w-sm rounded-lg bg-[#EDA20A] active:bg-[#FFC050] transition-colors duration-150">
                    <span className="text-white font-gilroy font-bold text-base tracking-wider py-2.5 block">
                      Sign In
                    </span>
                  </button>
                </div>
                <div className="mt-8 flex justify-center w-full">
                  <span className="text-sm font-aileron text-[#353330] tracking-wide">
                    Don't have an account?{' '}
                    <Link
                      to="/register"
                      className="text-[#EDA20A] hover:text-[#FFC050] transition-colors duration-150">
                        Register Here
                    </Link>
                  </span>
                </div>
            </div>
        </form>
      </Motion.div>
    </div>
  )
}

export default LoginPage;
