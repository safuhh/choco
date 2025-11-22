import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserByEmail } from "./Api/api";
import logo from "../Image/no.png";
import { toast } from "react-toastify";
export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setMsg("");

    if (!email || !pass) {toast.error("Enter both fields");
      return;
    }

    try {
      const users = await getUserByEmail(email);
      if (!users || users.length === 0){
         toast.error("No account found. Please register first.");
        return;}

      const user = users[0];

      // ❗️ FIX #1 – If user is BLOCKED, reject login immediately
    if (user.status === "blocked") {
  toast.error("Your account is blocked. Contact support.");
  return;
}


      if (!user.pass){ toast.error("Password not found");
        return;
      }
      if (user.pass !== pass) {
        toast.error("Incorrect password");
      return;
    }

      // Save user to localStorage (safe because they are not blocked)
      localStorage.setItem("user", JSON.stringify(user));

      // Admin redirect
      if (user.role === "admin") {
        toast.success("Admin login successful! Redirecting...");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        toast.success("Login successful! Redirecting...");
        setTimeout(() => navigate("/"), 1000);
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 space-y-6">
      <img src={logo} alt="Chocovera Logo" className="mb-2 w-14" />
      <span className="text-white text-3xl font-light">Chocovera</span>

      <div className="max-w-md w-full bg-white/10 backdrop-blur-sm border border-gray-300 rounded-2xl p-8">
        <h1 className="text-3xl text-white text-center mb-6 font-light">
          Welcome Back!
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
            onClick={handleLogin}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-md font-medium transition"
          >
            Login
          </button>

          {msg && <p className="text-center text-sm text-white mt-2">{msg}</p>}

          <p className="text-center text-sm text-white mt-2">
            New user?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-amber-400 hover:underline cursor-pointer"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
