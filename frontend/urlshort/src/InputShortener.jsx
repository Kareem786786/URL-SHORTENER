import React, { useState } from "react";

// 🔹 URL validation
const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const InputShortener = ({ setInputValue }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleClick = () => {
  setError("");

  if (!value) {
    setError("Please enter a URL");
    return;
  }

  let finalUrl = value.trim();

  // ✅ add protocol if missing
  if (!finalUrl.startsWith("http://") && !finalUrl.startsWith("https://")) {
    finalUrl = "https://" + finalUrl;
  }

  console.log("Final URL:", finalUrl); // 🔍 DEBUG

  try {
    new URL(finalUrl); // ✅ validation
  } catch (err) {
    console.log("Validation failed:", err);
    setError("Invalid URL");
    return;
  }

  setInputValue(finalUrl);
  setValue("");
};


  return (
    <div className="header">
      <h1>URL <span>SHORTENER</span></h1>

      <div>
        <input
          type="text"
          placeholder="Paste your link..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <button onClick={handleClick}>
          SHORTEN
        </button>
      </div>

      {/* ✅ error message (better than alert) */}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default InputShortener;
