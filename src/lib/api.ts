import axios from "axios";

const ZEROX_BASE = "https://api.0x.org";

export async function getPrice(sellToken: string, buyToken: string, sellAmount: string) {
  const res = await axios.get(`${ZEROX_BASE}/swap/v1/price`, {
    params: {
      sellToken,
      buyToken,
      sellAmount,
    },
  });
  return res.data;
}

export async function getQuote(sellToken: string, buyToken: string, sellAmount: string, taker: string) {
  const res = await axios.get(`${ZEROX_BASE}/swap/v1/quote`, {
    params: {
      sellToken,
      buyToken,
      sellAmount,
      taker,
      // Add your affiliateAddress here to earn swap fees
    },
  });
  return res.data;
}
