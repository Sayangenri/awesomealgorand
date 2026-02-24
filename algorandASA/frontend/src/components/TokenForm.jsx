import { useState } from "react";
import "./TokenForm.css";

export default function TokenForm() {
  const [form, setForm] = useState({
    name: "",
    unit: "",
    supply: "",
    decimals: "",
    url: ""
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [assetId, setAssetId] = useState(null);
  const [error, setError] = useState(null);

  const launchToken = async () => {
    setLoading(true);
    setError(null);
    setAssetId(null);

    try {
      setStatus("Connecting to Algorand network…");

      const res = await fetch("http://localhost:4000/create-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      setStatus("Signing & sending transaction…");

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Transaction failed");

      setStatus("Waiting for confirmation…");
      setAssetId(data.assetId);
      setStatus("Token created successfully!");
    } catch (err) {
      setError(err.message);
      setStatus("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="token-container">
      <h2 className="title">Launch Algorand Token</h2>

      <div className="form-group">
        <input placeholder="Token Name" onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Unit Name" onChange={e => setForm({ ...form, unit: e.target.value })} />
        <input placeholder="Total Supply" onChange={e => setForm({ ...form, supply: e.target.value })} />
        <input placeholder="Decimals" onChange={e => setForm({ ...form, decimals: e.target.value })} />
        <input placeholder="Website URL (optional)" onChange={e => setForm({ ...form, url: e.target.value })} />
      </div>

      <button className="launch-btn" onClick={launchToken} disabled={loading}>
        {loading ? "Launching…" : "Launch Token"}
      </button>

      {status && <p className="status">{status}</p>}

      {assetId && (
        <div className="result">
          <p>
            Asset ID: <strong>{assetId}</strong>
          </p>
          <a
            href={`https://testnet.algoexplorer.io/asset/${assetId}`}
            target="_blank"
            rel="noreferrer"
          >
            View on AlgoExplorer →
          </a>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}
