import React, { useRef } from "react";

export default function ImageUploader({ onFileSelected }) {
  const fileRef = useRef();

  const handleChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    onFileSelected(f, url);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <label className="block text-sm font-medium mb-2">Upload X-ray / Lab Image</label>
      <div className="flex items-center gap-4">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="block"
        />
        <button
          onClick={() => fileRef.current?.click()}
          className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700"
        >
          Choose File
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">Supported: JPG, PNG. Max recommended size: 5MB (client-side).</p>
    </div>
  );
}
