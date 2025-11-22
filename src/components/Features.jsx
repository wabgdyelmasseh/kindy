import React from "react";
import { Shield, FileText, Zap } from "lucide-react";

const features = [
  {
    icon: <Zap size={36} className="text-blue-700" />,
    title: "Instant and Accurate Analysis",
    desc: "Get results in seconds using the latest AI models",
  },
  {
    icon: <Shield size={36} className="text-blue-700" />,
    title: "Complete Privacy & Security",
    desc: "Your data and images are protected and encrypted",
  },
  {
    icon: <FileText size={36} className="text-blue-700" />,
    title: "Comprehensive Report",
    desc: "Receive a PDF file with analysis results and recommendations",
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-50 text-center">
      <h3 className="text-3xl font-bold mb-12">Features</h3>
      <div className="flex flex-col md:flex-row justify-center gap-10">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-md w-72 hover:shadow-lg transition">
            <div className="flex justify-center mb-4">{f.icon}</div>
            <h4 className="font-semibold text-lg mb-2">{f.title}</h4>
            <p className="text-gray-600 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
