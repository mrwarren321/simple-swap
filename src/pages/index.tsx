import { useEffect, useState } from "react";
import { useAccount, useSigner } from "wagmi";
import { getPrice, getQuote } from "../lib/api";

export default function Home() {
  const { address } = useAccount();
  const { data: signer } = useSigner();

  const [sellToken, setSellToken] = useState("ETH");
  const [buyToken, setBuyToken] = useState("DAI");
  const [sellAmount, setSellAmount] = useState("");
  const [priceData, setPriceData] = useState(null);

  useEffect(() => {
    if (sellToken && buyToken && sellAmount) {
      getPrice(sellToken, buyToken, sellAmount).then(setPriceData).catch(console.error);
    }
  }, [sellToken, buyToken, sellAmount]);

  const handleSwap = async () => {
    if (!address || !signer) return;
    const quote = await getQuote(sellToken, buyToken, sellAmount, address);
    const tx = {
      to: quote.to,
      data: quote.data,
      value: quote.value ? BigInt(quote.value) : undefined,
    };
    await signer.sendTransaction(tx);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">SimpleSwap</h1>
      <input
        type="text"
        placeholder="Amount"
        value={sellAmount}
        onChange={(e) => setSellAmount(e.target.value)}
        className="w-full p-2 border mb-4"
      />
      <div className="flex mb-4 space-x-2">
        <select
          value={sellToken}
          onChange={(e) => setSellToken(e.target.value)}
          className="flex-1 p-2 border"
        >
          <option value="ETH">ETH</option>
          <option value="USDC">USDC</option>
          <option value="DAI">DAI</option>
        </select>
        <select
          value={buyToken}
          onChange={(e) => setBuyToken(e.target.value)}
          className="flex-1 p-2 border"
        >
          <option value="DAI">DAI</option>
          <option value="ETH">ETH</option>
          <option value="USDC">USDC</option>
        </select>
      </div>
      <button onClick={handleSwap} className="w-full p-2 bg-blue-600 text-white rounded">
        Swap
      </button>
      {priceData && (
        <pre className="mt-4 text-xs bg-gray-100 p-2 rounded">
          {JSON.stringify(priceData, null, 2)}
        </pre>
      )}
    </div>
  );
}
