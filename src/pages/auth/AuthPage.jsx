import React, { useState } from "react";
import storage from "../../utils/storage";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

export default function AuthPage({ openPage }) {

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitForm = async () => {
    const url =
      mode === "login"
        ? "http://localhost:5000/auth/login"
        : "http://localhost:5000/auth/signup";

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (data.token) {
      storage.setItem("byan:token", data.token);
      alert("Login Successful 🎉");
      openPage("dashboard");
    } else {
      alert(data.error || "Something went wrong");
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google User:", decoded);

      const res = await fetch("http://localhost:5000/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: decoded.email, 
          name: decoded.name, 
          googleId: decoded.sub 
        }),
      });

      const data = await res.json();

      if (data.token) {
        storage.setItem("byan:token", data.token);
        alert("Google Login Successful 🎉");
        openPage("dashboard");
      } else {
        alert(data.error || "Google Login Failed");
      }
    } catch (error) {
      console.error("Google Auth Error", error);
      alert("Google Auth Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-gray-900 p-8 rounded-xl w-[400px]">

        <h1 className="text-2xl font-bold mb-4">
          {mode === "login" ? "Login" : "Create Account"}
        </h1>

        {mode === "signup" && (
          <input
            className="w-full mb-3 p-2 bg-gray-800 rounded border border-gray-700 focus:border-cyan-500 outline-none"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          className="w-full mb-3 p-2 bg-gray-800 rounded border border-gray-700 focus:border-cyan-500 outline-none"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 bg-gray-800 rounded border border-gray-700 focus:border-cyan-500 outline-none"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-cyan-600 hover:bg-cyan-700 py-2 rounded font-semibold transition-colors"
          onClick={submitForm}
        >
          {mode === "login" ? "Login" : "Signup"}
        </button>

        <div className="my-4 flex items-center justify-between">
            <span className="h-px bg-gray-700 w-full"></span>
            <span className="text-gray-500 px-2 text-sm">OR</span>
            <span className="h-px bg-gray-700 w-full"></span>
        </div>

        {/* 
            GOOGLE LOGIN - REQUIRES VALID CLIENT ID IN main.jsx
            Uncomment this block after adding your Google Client ID
        */}
        {/*
        <div className="flex justify-center">
            <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                    console.log('Login Failed');
                    alert("Google Login Failed");
                }}
                theme="filled_black"
                shape="pill"
            />
        </div>
        */}
        <div className="text-center text-xs text-gray-600 italic">
            (Google Login disabled - config required)
        </div>

        <p
          className="mt-4 text-sm text-cyan-400 cursor-pointer text-center hover:underline"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login"
            ? "Don't have an account? Create one"
            : "Already have an account? Login"}
        </p>

        <p
          className="mt-2 text-sm text-gray-500 cursor-pointer text-center hover:text-white"
          onClick={() => openPage("home")}
        >
          ← back to home
        </p>

      </div>
    </div>
  );
}
