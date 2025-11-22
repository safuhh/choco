import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserByEmail, registerUser } from "./Api/api";
import logo from '../Image/no.png'
import { toast } from "react-toastify";

export default function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    setMsg("");

    if (!email.trim() || !pass.trim()) return setMsg("Please fill all fields!");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return setMsg("Enter a valid email!");

    const passwordRegex = /(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}/;
    if (!passwordRegex.test(pass))
      return setMsg(
        "Password must be at least 6 characters, include 1 uppercase, 1 number, and 1 special character!"
      );

    try {
      const existing = await getUserByEmail(email);
      if (existing?.length > 0){
        toast.success("User already exists! Please login.");
      return;
    }

      // Set role based on email (admin or regular user)
      const role = email === "admin@gmail.com" ? "admin" : "user";
      const newUser = { email, pass, role };

      await registerUser(newUser);

      toast.success("Registration successful! Redirecting to login...");
      setEmail("");
      setPass("");

      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      console.error(err);
      toast.error("Server error. Try again later!");
    }
  };

  return (
   <div className="min-h-screen flex flex-col items-center justify-center px-4 space-y-6">

  {/* Logo + Brand Name stacked */}
  <div className="flex flex-col items-center">
    <img 
      src={logo} 
      alt="Chocovera Logo" 
      className="w-14 mb-2"
    />
    <span className="text-white text-3xl font-light">
      Chocovera
    </span>
  </div>

  {/* Form Card */}
  <div className="max-w-md w-full bg-white/10 backdrop-blur-sm border border-gray-300 rounded-2xl p-8">
    <h1 className="text-3xl text-white text-center mb-6 font-light">
      Create Account
    </h1>

    <div className="space-y-6">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-3 rounded-md border border-gray-400 bg-transparent text-white"
      />

      <input
        type="password"
        placeholder="Password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        className="w-full px-4 py-3 rounded-md border border-gray-400 bg-transparent text-white"
      />

      <button
        onClick={handleRegister}
        className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-md font-medium transition"
      >
        Register
      </button>

      {msg && <p className="text-center text-sm text-white mt-2">{msg}</p>}

      <p className="text-center text-sm text-white mt-2">
        Already have an account?{" "}
        <span
          onClick={() => navigate("/login")}
          className="text-amber-400 hover:underline cursor-pointer"
        >
          Login
        </span>
      </p>
    </div>
  </div>

</div>

  );
}
