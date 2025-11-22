
import React, { useEffect, useState } from "react";
import { getHistory, clearHistory } from "../services/history";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleClear = () => {
    if (window.confirm("هل تريد مسح السجل بالكامل؟")) {
      clearHistory();
      setHistory([]);
    }
  };

  return (
    <section className="py-12 px-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">History</h2>
        <button onClick={handleClear} className="border px-3 py-2 rounded hover:bg-gray-100">
          Clear History
        </button>
      </div>

      {history.length === 0 ? (
        <p className="text-gray-500">لا يوجد سجل تحاليل بعد.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full text-sm">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">File</th>
                <th className="px-4 py-2 text-left">Prediction</th>
                <th className="px-4 py-2 text-left">Score</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{new Date(h.date).toLocaleString()}</td>
                  <td className="px-4 py-2">{h.fileName}</td>
                  <td className="px-4 py-2">{h.prediction}</td>
                  <td className="px-4 py-2">{Math.round(h.score * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
