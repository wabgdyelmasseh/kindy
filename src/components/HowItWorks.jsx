import React from "react";

const steps = [
  { id: 1, title: "Upload Image", desc: "Add X-ray or lab image for analysis." },
  { id: 2, title: "AI Analysis", desc: "AI processes the image using trained models." },
  { id: 3, title: "View Results & Recommendations", desc: "See predictions and receive detailed report." },
];

export default function HowItWorks() {
  return (
    <section className="py-20 text-center">
      <h3 className="text-3xl font-bold mb-10">How It Works</h3>
      <div className="flex flex-col md:flex-row justify-center gap-12">
        {steps.map(step => (
          <div key={step.id} className="max-w-xs">
            <div className="text-blue-700 font-bold text-2xl mb-2">{step.id}.</div>
            <h4 className="font-semibold mb-2">{step.title}</h4>
            <p className="text-gray-600 text-sm">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
