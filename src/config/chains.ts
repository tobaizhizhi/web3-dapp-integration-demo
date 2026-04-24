import { sepolia } from "wagmi/chains";

export const supportedChains = [sepolia] as const;

export const sepoliaRpcUrl =
  process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ??
  "https://ethereum-sepolia-rpc.publicnode.com";
