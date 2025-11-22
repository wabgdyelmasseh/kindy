import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Predict from "./pages/Predict";
import History from "./pages/History";


export default function App() {
  return (
    <BrowserRouter>
      <div className="font-sans bg-white text-gray-900 min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <>
              <HeroSection />
              <Features />
              <HowItWorks />
            </>
          } />
          <Route path="/predict" element={<Predict />} />
          <Route path="/history" element={<History />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}
