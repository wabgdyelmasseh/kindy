import React, { useState } from "react";
import { analyzeImage } from "../services/fakeAI";
import { saveToHistory } from "../services/history";
import { jsPDF } from "jspdf";

// 🧩 مكون رفع الصورة (مضاف هنا مباشرة)
function ImageUploader({ onFileSelected }) {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      onFileSelected(file, previewUrl);
    }
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
      <p className="mb-3 text-gray-600">Upload kidney scan image</p>
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="block w-full text-sm text-gray-700"
      />
    </div>
  );
}

// 🧠 المكون الرئيسي
export default function Predict() {
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = (file, previewUrl) => {
    setImageFile(file);
    setPreview(previewUrl);
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!imageFile) return alert("اختر صورة أولاً.");
    setLoading(true);

    const res = await analyzeImage(imageFile, false); // false = استخدم الـfake AI
    setResult(res);

    saveToHistory({
      date: new Date().toISOString(),
      fileName: imageFile.name,
      prediction: res.prediction,
      score: res.score,
      notes: res.notes,
    });

    setLoading(false);
  };

  const downloadPDF = () => {
    if (!result) return;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("AI Kidney Health - Analysis Report", 14, 20);
    doc.setFontSize(12);
    doc.text(`Date: ${new Date().toLocaleString()}`, 14, 32);
    doc.text(`Prediction: ${result.prediction}`, 14, 44);
    doc.text(`Risk Score: ${Math.round(result.score * 100)}%`, 14, 54);
    doc.text("Notes:", 14, 68);
    const lines = doc.splitTextToSize(result.notes, 180);
    doc.text(lines, 14, 76);

    if (preview) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = preview;
      img.onload = () => {
        const maxW = 170;
        const ratio = img.width / img.height;
        const w = Math.min(maxW, img.width);
        const h = w / ratio;
        doc.addImage(img, "JPEG", 14, 110, w, h);
        doc.save("kidney-report.pdf");
      };
      img.onerror = () => doc.save("kidney-report.pdf");
    } else {
      doc.save("kidney-report.pdf");
    }
  };

  return (
    <section className="py-12 px-6 md:px-12 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Predict — Upload Image</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <ImageUploader onFileSelected={handleFile} />

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleAnalyze}
              className="bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700 disabled:opacity-60"
              disabled={loading}
            >
              {loading ? "Analyzing..." : "Analyze Image"}
            </button>

            <button
              onClick={() => {
                setImageFile(null);
                setPreview(null);
                setResult(null);
              }}
              className="border px-4 py-2 rounded-md"
            >
              Reset
            </button>
          </div>
        </div>

        <div>
          <div className="bg-white p-4 rounded-xl shadow-md min-h-[220px]">
            <h3 className="font-semibold mb-3">Preview</h3>
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="max-h-64 object-contain mx-auto rounded"
              />
            ) : (
              <div className="text-gray-500">No image uploaded yet.</div>
            )}
          </div>

          <div className="bg-white p-4 rounded-xl shadow-md mt-6">
            <h3 className="font-semibold mb-3">Result</h3>
            {result ? (
              <>
                <div className="mb-2">
                  <strong>Prediction:</strong> {result.prediction}
                </div>
                <div className="mb-2">
                  <strong>Risk Score:</strong> {Math.round(result.score * 100)}%
                </div>
                <div className="mb-2 text-sm text-gray-700">
                  {result.notes}
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={downloadPDF}
                    className="bg-green-600 px-3 py-2 rounded text-white hover:bg-green-700"
                  >
                    Download PDF Report
                  </button>
                </div>
              </>
            ) : (
              <div className="text-gray-500">
                النتيجة ستظهر هنا بعد الضغط على Analyze.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
