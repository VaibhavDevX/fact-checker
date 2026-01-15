import { useState } from "react";

const FactCheck = () => {
  const [news, setNews] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verifyNews = async () => {
    if (!news) return alert("Enter some news first");

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/fact-check/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: news }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("Backend not reachable");
    }

    setLoading(false);
  };

  return (
    <div className="card">
      <h2>🧪 Fact Check Tool</h2>

      <textarea
        rows="5"
        placeholder="Paste news here..."
        value={news}
        onChange={(e) => setNews(e.target.value)}
      />

      <button onClick={verifyNews} disabled={loading}>
        {loading ? "Checking..." : "Verify News"}
      </button>

      {result && (
        <div className="card" style={{ marginTop: "20px" }}>
          <h3>✅ Result</h3>
          <p><b>Verdict:</b> {result.verdict}</p>
          <p><b>Confidence:</b> {result.confidence}%</p>
        </div>
      )}
    </div>
  );
};

export default FactCheck;
