import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-blue-900 text-white">
      <h1 className="text-xl font-bold">AI Kidney Health</h1>
      <ul className="flex gap-6 text-sm items-center">
        <li>
          <Link className={`hover:underline ${loc.pathname === "/" ? "font-semibold" : ""}`} to="/">Home</Link>
        </li>
        <li>
  <Link className={`hover:underline ${loc.pathname === "/history" ? "font-semibold" : ""}`} to="/history">History</Link>
</li>

        <li>
          <Link className={`hover:underline ${loc.pathname === "/predict" ? "font-semibold" : ""}`} to="/predict">Predict</Link>
        </li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <Link to="/predict" className="bg-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
        Start Analysis
      </Link>
    </nav>
  );
}
