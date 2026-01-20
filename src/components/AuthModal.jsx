import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEye,
  FaEyeSlash,
  FaFacebookF,
  FaGoogle,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { useForm } from "react-hook-form";

export default function AuthModal({ open, setOpen }) {
  const [mode, setMode] = useState("signin");
  const [show, setShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const fade = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { duration: 0.3 },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            {...fade}
            className="relative w-[400px] bg-white rounded-xl shadow-xl p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 text-xl"
            >
              ×
            </button>

            <AnimatePresence mode="wait">
              {mode === "signin" ? (
                <motion.div key="signin" {...fade}>
                  <h1 className="text-3xl font-semibold mb-2 text-center">
                    Sign in
                  </h1>

                  <label className="block text-sm mb-1">Email</label>
                  <input placeholder="example@gmail.com" 
                     type="email"
                    className="placeholder-slate-400 w-full border rounded-lg p-3 mb-4"
                  />

                  <label className="block text-sm mb-1">Password</label>
                  
                  
                  <div className="relative mb-4 ">
                    <input placeholder="!qWashv23#gsh"
                      type={show ? "text" : "password"}
                      className="w-full border placeholder-slate-400 rounded-lg p-3 pr-10"
                      {...register("password", { required: true })}
                    />
                    {show ? (
                      <FaEyeSlash
                        className="absolute right-3 top-3.5 cursor-pointer"
                        onClick={() => setShow(false)}
                      />
                    ) : (
                      <FaEye
                        className="absolute right-3 top-3.5 cursor-pointer"
                        onClick={() => setShow(true)}
                      />
                    )}
                  </div>

                  <button className="w-full p-3 rounded-lg bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-semibold">
                    Sign in
                  </button>

                  <p className="text-center mt-4 text-sm">
                    Don’t have an account?{" "}
                    <span
                      className="text-red-500 cursor-pointer"
                      onClick={() => setMode("signup")}
                    >
                      Sign up
                    </span>
                  </p>

                  <div className="flex justify-center gap-4 mt-4">
                    <Social  icon={<FaFacebookF />} />
                    <Social icon={<FaGoogle />} />
                    <Social icon={<FaTwitter />} />
                    <Social icon={<FaLinkedinIn />} />
                  </div>
                </motion.div>
              ) : (
                <motion.div key="signup" {...fade}>
                  <h1 className="text-3xl font-semibold mb-4 text-center">
                    Sign up
                  </h1>

                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full border rounded-lg p-3 mb-4"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full border rounded-lg p-3 mb-4"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full border rounded-lg p-3 mb-4"
                  />

                  <button className="w-full p-3 rounded-lg bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-semibold">
                    Sign up
                  </button>

                  <p className="text-center mt-4 text-sm">
                    Already have an account?{" "}
                    <span
                      className="text-red-500 cursor-pointer"
                      onClick={() => setMode("signin")}
                    >
                      Sign in
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const Social = ({ icon }) => (
  <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-red-500 hover:text-white transition">
    {icon}
  </button>
);
