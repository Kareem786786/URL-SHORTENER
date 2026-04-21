import React, { useEffect, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

const LinkResult = ({ inputValue }) => {
  const [slink, setSlink] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!inputValue) return;

      try {
        setLoading(true);
        setError("");

        const res = await fetch("http://localhost:5000/shorten", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url: inputValue }),
        });

        if (!res.ok) {
          const err = await res.json();
          setError(err.msg || "Something went wrong");
          return;
        }

        const data = await res.json();
        setSlink(data.shortUrl);

      } catch (error) {
        console.log(error);
        setError("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [inputValue]);

  // copy reset timer
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => {
        setCopied(false);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [copied]);

  return (
    <div className="result">

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && slink && (
        <div>
          <a href={slink} target="_blank" rel="noreferrer">
            {slink}
          </a>

          <br /><br />

          <CopyToClipboard text={slink} onCopy={() => setCopied(true)}>
            <button className={copied ? "copied" : ""}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </CopyToClipboard>
        </div>
      )}

    </div>
  );
};

export default LinkResult;
