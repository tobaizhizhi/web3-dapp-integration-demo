"use client";

import { useMemo, useState } from "react";
import {
  formatUnits,
  getAddress,
  isAddress,
  type Address,
  zeroAddress,
} from "viem";
import {
  useConnection,
  useReadContracts,
  useSwitchChain,
} from "wagmi";
import { sepolia } from "wagmi/chains";

import { erc20Abi } from "@/abis/erc20";
import { sepoliaUsdcContract } from "@/config/contracts";
import { parseContractError } from "@/utils/parse-contract-error";

function formatAddress(address?: Address) {
  if (!address) {
    return "未连接";
  }

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatTokenBalance(value?: bigint, decimals?: number, symbol?: string) {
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

export function useContractDemo() {
  const [contractAddressInput, setContractAddressInput] = useState("");

  const { address, chainId, isConnected } = useConnection();
  const isSepolia = chainId === sepolia.id;

  const {
    mutate: switchChain,
    isPending: isSwitchPending,
    error: switchChainError,
  } = useSwitchChain();

  const contractAddress = useMemo(() => {
    const value = contractAddressInput.trim();

    if (!isAddress(value)) {
      return undefined;
    }

    return getAddress(value);
  }, [contractAddressInput]);

  const hasAddressInput = contractAddressInput.trim().length > 0;
  const addressError =
    hasAddressInput && !contractAddress
      ? "合约地址格式不正确，请输入 0x 开头的地址。"
      : undefined;

  const ownerAddress = address ?? zeroAddress;
  const safeContractAddress = contractAddress ?? zeroAddress;
  const canRead = isConnected && isSepolia && Boolean(contractAddress);

  const { data, isLoading, isFetching, error, refetch } = useReadContracts({
    allowFailure: false,
    contracts: [
      {
        address: safeContractAddress,
        abi: erc20Abi,
        functionName: "name",
        chainId: sepolia.id,
      },
      {
        address: safeContractAddress,
        abi: erc20Abi,
        functionName: "symbol",
        chainId: sepolia.id,
      },
      {
        address: safeContractAddress,
        abi: erc20Abi,
        functionName: "decimals",
        chainId: sepolia.id,
      },
      {
        address: safeContractAddress,
        abi: erc20Abi,
        functionName: "balanceOf",
        args: [ownerAddress],
        chainId: sepolia.id,
      },
    ],
    query: {
      enabled: canRead,
    },
  });

  const readData = canRead ? data : undefined;
  const tokenName = typeof readData?.[0] === "string" ? readData[0] : "--";
  const tokenSymbol = typeof readData?.[1] === "string" ? readData[1] : "--";
  const tokenDecimals =
    typeof readData?.[2] === "number" ? readData[2] : undefined;
  const tokenBalance =
    typeof readData?.[3] === "bigint" ? readData[3] : undefined;

  const handleContractAddressChange = (value: string) => {
    setContractAddressInput(value);
  };

  const handleUseSampleContract = () => {
    setContractAddressInput(sepoliaUsdcContract.address);
  };

  const handleClearContractAddress = () => {
    setContractAddressInput("");
  };

  const handleSwitchToSepolia = () => {
    switchChain({ chainId: sepolia.id });
  };

  const handleReadContract = () => {
    if (!canRead) {
      return;
    }

    refetch();
  };

  const runtimeError =
    error ?? switchChainError ?? (addressError ? new Error(addressError) : null);

  const readStatusLabel = !isConnected
    ? "请先连接钱包"
    : !isSepolia
      ? "请先切换到 Sepolia"
      : !hasAddressInput
        ? "请输入 ERC-20 合约地址"
        : addressError
          ? "合约地址格式不正确"
          : isLoading || isFetching
            ? "正在读取合约"
            : readData
              ? "合约读取成功"
              : "准备读取合约";

  return {
    canRead,
    contractAddress,
    contractAddressInput,
    errorMessage: runtimeError ? parseContractError(runtimeError) : undefined,
    handleContractAddressChange,
    handleClearContractAddress,
    handleReadContract,
    handleSwitchToSepolia,
    handleUseSampleContract,
    hasContractAddress: hasAddressInput,
    isConnected,
    isReading: isLoading || isFetching,
    isUsingSampleContract: contractAddress === sepoliaUsdcContract.address,
    isSepolia,
    isSwitchPending,
    ownerAddress: address ?? "未连接",
    readStatusLabel,
    sampleContractAddress: sepoliaUsdcContract.address,
    sampleContractExplorerUrl: sepoliaUsdcContract.explorerUrl,
    sampleContractLabel: sepoliaUsdcContract.label,
    shortOwnerAddress: formatAddress(address),
    tokenBalanceLabel: formatTokenBalance(
      tokenBalance,
      tokenDecimals,
      tokenSymbol,
    ),
    tokenDecimalsLabel: tokenDecimals === undefined ? "--" : String(tokenDecimals),
    tokenName,
    tokenSymbol,
  };
}
