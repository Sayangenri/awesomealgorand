import { useEffect, useState } from "react";

const WALLET_ADDRESS = "JGTRY3U7ANPCEBPADL2CWOCK7YZTSYPPXPMAVC4DBGMYZDPYV5EA67TU";

export default function CreatedTokens() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/created-tokens/${WALLET_ADDRESS}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch tokens");
        return res.json();
      })
      .then(data => {
        setTokens(data.assets || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ color: "#000000" }}>Loading created tokens…</p>;
  if (error) return <p style={{ color: "#000000" }}>{error}</p>;

  if (tokens.length === 0) {
    return <p style={{ color: "#000000" }}>No tokens created by this wallet.</p>;
  }

  return (
    <div style={{ marginTop: 32, color: "#000000" }}>
      <h3 style={{ color: "#000000" }}>Created Tokens</h3>

      {tokens.map(asset => (
        <div key={asset.index} style={{ marginTop: 12, padding: "10px", background: "#f5f5f5", borderRadius: "8px" }}>
          <strong>{asset.params.name}</strong>{" "}
          ({asset.params["unit-name"]})
          <br />
          Asset ID: {asset.index}
        </div>
      ))}
    </div>
  );
}
