import { createConfig, http } from "wagmi";
import { injected } from "wagmi/connectors";

import { sepoliaRpcUrl, supportedChains } from "@/config/chains";

export function getWagmiConfig() {
  return createConfig({
    chains: supportedChains,
    ssr: true,
    connectors: [injected({ target: "metaMask" })],
    transports: {
      [supportedChains[0].id]: http(sepoliaRpcUrl),
    },
  });
}
