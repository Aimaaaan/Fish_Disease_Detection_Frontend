"use client";
import { useState } from "react";
export default function UploadPage() {
  type ResultType = {
  prediction?: string;
  confidence?: string;
  error?: string;
  } | null;

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ResultType>(null);
  const [loading, setLoading] = useState(false);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
  if (!image) {
    alert("Please upload an image first!");
    return;
  }

  setLoading(true);
  setResult(null); // clear previous result

  const formData = new FormData();
  formData.append("file", image);

  try {
    const res = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log(data);

    if (data.error) {
      setResult({ error: data.error });
    } else {
      setResult({
        prediction: data.prediction,
        confidence: (data.confidence * 100).toFixed(2),
      });
    }
  } catch (err) {
    console.error(err);
    setResult({ error: "Something went wrong..." });
  }

  setLoading(false);
  };



  const removeImage = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setLoading(false);
  };

  return (
   <main className="relative min-h-screen flex flex-col items-center text-white font-inter overflow-auto py-20 px-4">

  {/* Background */}
  <div
    className="fixed inset-0 bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: "url('/fish-bg.jpg')" }}
  />
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />

  {/* Content wrapper */}
  <div className="relative z-10 w-full max-w-3xl mx-auto text-center space-y-12">


      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fish-bg.jpg')" }}
      />
      <div className="fixed inset-0 bg-white/500 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl text-center px-6 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-orbitron mb-5 drop-shadow-lg">
          AI-Powered Fish Disease Detection
        </h1>
<section className="w-full text-center my-12">
  <p className="text-lg text-gray-300 max-w-3xl mx-auto">
    Let us analyze and detect possible diseases using our AI-powered model.  
    Simply upload a clear photo and get results in seconds.
  </p>
</section>

        {/* Upload Card */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl transition-transform duration-300 hover:scale-[1.02]">
          <label
            htmlFor="file"
            className="block w-full border-2 border-dashed border-gray-500 rounded-xl p-10 cursor-pointer hover:border-blue-400 transition flex flex-col items-center justify-center"
          >
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="rounded-xl w-full h-64 object-cover mb-3 shadow-lg"
              />
            ) : (
              <>
                <svg
                  className="w-14 h-14 mb-3 text-gray-400 transition-transform group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16l4-4a3 3 0 014 0l4 4m4 0V8m0 8l-4-4a3 3 0 00-4 0l-4 4"
                  />
                </svg>
                <p className="text-gray-400 text-sm">
                  Drag & drop or click to upload
                </p>
              </>
            )}
            <input
              id="file"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            {image && (
              <>
                <button
                  onClick={handleUpload}
                  className="flex-1 py-3 rounded-full bg-white text-black font-orbitron text-lg transition-colors duration-300 hover:bg-black hover:text-white"
                >
                  Detect Disease
                </button>

                <button
                  onClick={removeImage}
                  className="flex-1 py-3 rounded-full bg-red-600 text-white font-orbitron text-lg transition-colors duration-300 hover:bg-red-800"
                >
                  Remove
                </button>
              </>
            )}
          </div>

          {result && (
            <div className="mt-8 p-6 bg-white/10 border border-white/20 rounded-xl backdrop-blur-md shadow-lg animate-fade-in">
            {result.error ? (
              <p className="text-red-400 text-lg font-semibold">{result.error}</p>
                ) : (
              <>
              <h2 className="text-2xl font-bold text-green-400">
              🐟 Disease Prediction Result
              </h2>
            <p className="text-lg mt-2">
              <span className="font-semibold text-white">Disease:</span>{" "}
              <span className="text-blue-300">{result.prediction}</span>
            </p>
            <p className="text-lg">
            <span className="font-semibold text-white">Confidence:</span>{" "}
            <span className="text-yellow-300">{result.confidence}%</span>
            </p>
            </>
          )}
          </div>
        )}

      </div>
<div className="mt-12">
          <div className="backdrop-blur rounded-2xl p-6 shadow-xl animate-fade-in hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            <h2 className="text-2xl font-orbitron mb-4 text-left text-white">
              💡 Tips for Best Results
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-2 leading-relaxed text-left">
              <li>Use good lighting to capture clear details of your fish.</li>
              <li>Make sure the fish is in focus and clearly visible.</li>
              <li>Include the entire fish in the frame when possible.</li>
              <li>Avoid blurry, grainy, or dark images.</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </main>
  );
}