import { useEffect, useState } from "react";
import axios from "axios";

interface Data {
  price: number;
  change24h: number;
  signal: "BULLISH" | "BEARISH";
}

export default function App() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<Data>("/api/analysis")
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{textAlign:'center'}}>Loading…</p>;
  if (error) return <p style={{color:'red', textAlign:'center'}}>Error: {error}</p>;

  return (
    <main style={{ fontFamily: 'sans-serif', textAlign: 'center', marginTop: '2rem' }}>
      <h1>Braincast 2.0</h1>
      <h2>{data?.signal}</h2>
      <p>
        Price: ${data?.price.toFixed(2)} — 24 h change: {data?.change24h.toFixed(2)}%
      </p>
    </main>
  );
}
