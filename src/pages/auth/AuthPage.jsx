import React, { useState } from "react";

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
      localStorage.setItem("byan:token", data.token);
      alert("Login Successful 🎉");
      openPage("dashboard");
    } else {
      alert(data.error || "Something went wrong");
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
            className="w-full mb-3 p-2 bg-gray-800 rounded"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-3 p-2 bg-gray-800 rounded"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-red-600 py-2 rounded"
          onClick={submitForm}
        >
          {mode === "login" ? "Login" : "Signup"}
        </button>

        <p
          className="mt-3 text-sm text-red-300 cursor-pointer"
          onClick={() => setMode(mode === "login" ? "signup" : "login")}
        >
          {mode === "login"
            ? "Don't have an account? Create one"
            : "Already have an account? Login"}
        </p>

        <p
          className="mt-3 text-sm text-gray-400 cursor-pointer"
          onClick={() => openPage("home")}
        >
          ← back to home
        </p>

      </div>
    </div>
  );
}
