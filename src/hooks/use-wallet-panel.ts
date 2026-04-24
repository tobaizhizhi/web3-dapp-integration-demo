"use client";

import { formatUnits, type Address } from "viem";
import {
  useBalance,
  useChains,
  useConnect,
  useConnection,
  useConnectors,
  useDisconnect,
  useSwitchChain,
} from "wagmi";
import { sepolia } from "wagmi/chains";

type EthereumProvider = {
  isMetaMask?: boolean;
  providers?: EthereumProvider[];
};

function formatAddress(address?: Address) {
  if (!address) {
    return "未连接";
  }

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatBalance(value?: bigint, decimals?: number, symbol?: string) {
  if (value === undefined || decimals === undefined || !symbol) {
    return "--";
  }

  const formatted = formatUnits(value, decimals);
  const numericValue = Number.parseFloat(formatted);
  if (Number.isNaN(numericValue)) {
    return `${formatted} ${symbol}`;
  }

  return `${numericValue.toFixed(numericValue >= 1 ? 4 : 6)} ${symbol}`;
}

export function useWalletPanel() {
  const ethereum =
    typeof window === "undefined"
      ? undefined
      : (window as Window & { ethereum?: EthereumProvider }).ethereum;
  const hasMetaMask =
    Boolean(ethereum?.isMetaMask) ||
    Boolean(ethereum?.providers?.some((provider) => provider.isMetaMask));

  const { address, chain, chainId, connector, isConnected, status } =
    useConnection();
  const connectors = useConnectors();
  const chains = useChains();

  const metaMaskConnector =
    connectors.find((item) => item.id === "metaMask") ?? connectors[0];

  const {
    mutate: connect,
    isPending: isConnectPending,
    error: connectError,
  } = useConnect();
  const {
    mutate: disconnect,
    isPending: isDisconnectPending,
    error: disconnectError,
  } = useDisconnect();
  const {
    mutate: switchChain,
    isPending: isSwitchPending,
    error: switchChainError,
  } = useSwitchChain();

  const isSepolia = chainId === sepolia.id;
  const currentChain = chains.find((item) => item.id === chainId) ?? chain;

  const { data: balance, isLoading: isBalanceLoading, error: balanceError } =
    useBalance({
      address,
      chainId: sepolia.id,
      query: {
        enabled: Boolean(address) && isSepolia,
      },
    });

  const errorMessage =
    connectError?.message ??
    disconnectError?.message ??
    switchChainError?.message ??
    balanceError?.message;

  const handleConnect = () => {
    if (!metaMaskConnector) {
      return;
    }

    connect({ connector: metaMaskConnector });
  };

  const handleDisconnect = () => {
    disconnect();
  };

  const handleSwitchToSepolia = () => {
    switchChain({ chainId: sepolia.id });
  };

  return {
    balanceLabel: !isConnected
      ? "--"
      : !isSepolia
        ? "切换到 Sepolia 后显示"
        : isBalanceLoading
          ? "读取中..."
          : formatBalance(balance?.value, balance?.decimals, balance?.symbol),
    chainLabel: currentChain?.name ?? (chainId ? `Chain ID ${chainId}` : "未连接"),
    connectorLabel: connector?.name ?? "未连接",
    errorMessage,
    hasMetaMask,
    isConnected,
    isConnectPending,
    isDisconnectPending,
    isSepolia,
    isSwitchPending,
    networkStatusLabel: isConnected
      ? isSepolia
        ? "已连接到 Sepolia"
        : "当前不是 Sepolia"
      : "等待连接钱包",
    shortAddress: formatAddress(address),
    statusLabel: status,
    handleConnect,
    handleDisconnect,
    handleSwitchToSepolia,
  };
}
