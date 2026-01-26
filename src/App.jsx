import React from "react";
import BYANWebsite from "./pages/BYANWebsite";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AIProviderWrapper } from "./pages/resume/AIProviderContext";

export default function App() {
  return (
    <AIProviderWrapper>
      <Toaster position="bottom-right" />

      <Router>
        <AnimatePresence mode="wait">
          <Routes>

            {/* Homepage */}
            <Route path="/" element={<BYANWebsite />} />

            {/* Auth Pages */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

          </Routes>
        </AnimatePresence>
      </Router>
    </AIProviderWrapper>
  );
}
