import "../styles/globals.css";
import { WagmiConfig, createConfig } from "wagmi";
import { RainbowKitProvider, connectorsForWallets, wallet } from "@rainbow-me/rainbowkit";
import { publicProvider } from "wagmi/providers/public";
import { ourChains } from "../lib/chains";

const config = createConfig({
  autoConnect: true,
  connectors: connectorsForWallets([
    {
      groupName: "Wallets",
      wallets: [
        wallet.metaMask(),
        wallet.coinbaseWallet({ appName: "SimpleSwap" }),
        wallet.walletConnect(),
      ],
    },
  ]),
  publicClient: publicProvider(),
});

export default function App({ Component, pageProps }) {
  return (
    <WagmiConfig config={config}>
      <RainbowKitProvider chains={ourChains}>
        <Component {...pageProps} />
      </RainbowKitProvider>
    </WagmiConfig>
  );
}
