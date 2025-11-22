export async function analyzeImage(file, useRealAPI = false) {
  if (useRealAPI) {
    // قراءة الصورة وتحويلها Base64
    const base64 = await toBase64(file);
    const res = await fetch("https://api.example.com/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: 1,
        image_base64: base64,
      }),
    });

    const data = await res.json();
    return {
      prediction: data.prediction || "Unknown",
      score: data.score || 0.5,
      notes: data.notes || "No details provided.",
    };
  } else {
    // استخدام التحليل التجريبي القديم
    return fakeAI(file);
  }
}

// 🔹 محاكاة مؤقتة (كما في النسخة السابقة)
function fakeAI(file) {
  return new Promise((resolve) => {
    const sizeKB = Math.max(1, Math.round(file.size / 1024));
    setTimeout(() => {
      const base = Math.random() * 0.6 + 0.2;
      const modifier = Math.min(0.2, (sizeKB / 5000) * 0.2);
      const score = Math.min(0.99, base + modifier);

      const prediction = score > 0.5 ? "Possible Kidney Disease" : "Low Risk";
      const notes = score > 0.5
        ? "The image shows possible signs of kidney disease."
        : "No significant abnormalities detected.";

      resolve({ prediction, score, notes });
    }, 1500);
  });
}

// تحويل ملف إلى Base64 لإرساله للـAPI
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = (error) => reject(error);
  });
}
