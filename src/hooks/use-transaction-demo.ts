"use client";

import { useMemo, useState } from "react";
import { formatEther, parseEther, type Address, type Hash } from "viem";
import {
  useBalance,
  useConnection,
  useSendTransaction,
  useSwitchChain,
  useWaitForTransactionReceipt,
} from "wagmi";
import { sepolia } from "wagmi/chains";

import { parseTransactionError } from "@/utils/parse-transaction-error";

function formatAddress(address?: Address) {
  if (!address) {
    return "未连接";
  }

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatNativeBalance(value?: bigint) {
  if (value === undefined) {
    return "--";
  }

  const amount = Number.parseFloat(formatEther(value));
  if (Number.isNaN(amount)) {
    return "--";
  }

  return `${amount.toFixed(amount >= 1 ? 4 : 6)} ETH`;
}

export function useTransactionDemo() {
  const [amountInput, setAmountInput] = useState("0");

  const { address, chainId, isConnected, status } = useConnection();
  const isSepolia = chainId === sepolia.id;

  const {
    mutate: switchChain,
    isPending: isSwitchPending,
    error: switchChainError,
  } = useSwitchChain();

  const parsedAmount = useMemo(() => {
    const value = amountInput.trim();

    if (!value) {
      return undefined;
    }

    try {
      return parseEther(value);
    } catch {
      return undefined;
    }
  }, [amountInput]);

  const amountError = !amountInput.trim()
    ? "请输入转账金额。"
    : parsedAmount === undefined
      ? "金额格式不正确，请输入像 0、0.001 这样的值。"
      : undefined;

  const {
    mutate: sendTransaction,
    data: hash,
    isPending: isSendPending,
    error: sendError,
  } = useSendTransaction();

  const {
    data: receipt,
    isLoading: isReceiptLoading,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    chainId: sepolia.id,
    hash,
    query: {
      enabled: Boolean(hash),
    },
  });

  const { data: balance } = useBalance({
    address,
    chainId: sepolia.id,
    query: {
      enabled: Boolean(address) && isSepolia,
    },
  });

  const handleAmountChange = (value: string) => {
    setAmountInput(value);
  };

  const handleSwitchToSepolia = () => {
    switchChain({ chainId: sepolia.id });
  };

  const handleSendTransaction = () => {
    if (!address || parsedAmount === undefined || !isSepolia) {
      return;
    }

    sendTransaction({
      chainId: sepolia.id,
      to: address,
      value: parsedAmount,
    });
  };

  const runtimeError =
    sendError ?? receiptError ?? switchChainError ?? (amountError ? new Error(amountError) : null);

  const errorMessage = runtimeError
    ? parseTransactionError(runtimeError)
    : undefined;

  const canSubmit =
    Boolean(address) &&
    isConnected &&
    isSepolia &&
    parsedAmount !== undefined &&
    !isSendPending &&
    !isReceiptLoading;

  const transactionStatusLabel = !isConnected
    ? "请先连接钱包"
    : !isSepolia
      ? "请先切换到 Sepolia"
      : isSendPending
        ? "等待钱包签名"
        : isReceiptLoading
          ? "交易已发送，等待确认"
          : receipt
            ? receipt.status === "success"
              ? "交易已确认"
              : "交易执行失败"
            : "准备发起自转账测试";

  return {
    amountInput,
    balanceLabel: formatNativeBalance(balance?.value),
    canSubmit,
    errorMessage,
    explorerUrl: hash ? `https://sepolia.etherscan.io/tx/${hash}` : undefined,
    handleAmountChange,
    handleSendTransaction,
    handleSwitchToSepolia,
    isConnected,
    isReceiptLoading,
    isSendPending,
    isSepolia,
    isSwitchPending,
    recipientAddress: address ?? "未连接",
    shortAddress: formatAddress(address),
    statusLabel: status,
    transactionHash: hash as Hash | undefined,
    transactionStatusLabel,
    transactionValueLabel:
      parsedAmount === undefined
        ? "--"
        : `${amountInput.trim() || "0"} ETH`,
  };
}
