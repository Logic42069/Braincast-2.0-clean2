
import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const url =
      "https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC&tsyms=USD";
    const { data } = await axios.get(url, { timeout: 8000 });

    const raw = data?.RAW?.BTC?.USD;
    if (!raw) throw new Error("Missing data");

    const price = raw.PRICE;
    const change24h = raw.CHANGEPCT24HOUR;
    const signal = change24h > 0 ? "BULLISH" : "BEARISH";

    res.status(200).json({ price, change24h, signal });
  } catch (err:any) {
    res.status(500).json({ error: err.message || "Failed" });
  }
}
