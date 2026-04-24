"use client";

import { useEffect, useMemo, useState } from "react";
import { getAddress, isAddress, type Hash, zeroAddress } from "viem";
import {
  useConnection,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { sepolia } from "wagmi/chains";

import { counterAbi } from "@/abis/counter";
import { mySepoliaCounterContract } from "@/config/contracts";
import { parseContractError } from "@/utils/parse-contract-error";

function formatCounterValue(value?: bigint) {
  return value === undefined ? "--" : value.toString();
}

export function useCounterContract() {
  const [counterAddressInput, setCounterAddressInput] = useState("");
  const [setNumberInput, setSetNumberInput] = useState("0");
  const [lastWriteAction, setLastWriteAction] = useState<
    "increment" | "setNumber" | null
  >(null);

  const { chainId, isConnected } = useConnection();
  const isSepolia = chainId === sepolia.id;

  const {
    mutate: switchChain,
    isPending: isSwitchPending,
    error: switchChainError,
  } = useSwitchChain();

  const counterAddress = useMemo(() => {
    const value = counterAddressInput.trim();

    if (!isAddress(value)) {
      return undefined;
    }

    return getAddress(value);
  }, [counterAddressInput]);

  const hasAddressInput = counterAddressInput.trim().length > 0;
  const addressError =
    hasAddressInput && !counterAddress
      ? "Counter 合约地址格式不正确，请输入 0x 开头的地址。"
      : undefined;

  const safeCounterAddress = counterAddress ?? zeroAddress;
  const canRead = isConnected && isSepolia && Boolean(counterAddress);
  const parsedSetNumber = useMemo(() => {
    const value = setNumberInput.trim();

    if (!value) {
      return undefined;
    }

    if (!/^\d+$/.test(value)) {
      return undefined;
    }

    return BigInt(value);
  }, [setNumberInput]);
  const setNumberError =
    setNumberInput.trim() && parsedSetNumber === undefined
      ? "setNumber 只支持输入非负整数，比如 0、1、42。"
      : undefined;

  const {
    data: numberValue,
    isLoading: isReadLoading,
    isFetching: isReadFetching,
    error: readError,
    refetch,
  } = useReadContract({
    address: safeCounterAddress,
    abi: counterAbi,
    functionName: "number",
    chainId: sepolia.id,
    query: {
      enabled: canRead,
    },
  });

  const {
    mutate: writeContract,
    data: hash,
    isPending: isWritePending,
    error: writeError,
  } = useWriteContract();

  const {
    data: receipt,
    isLoading: isConfirming,
    error: receiptError,
  } = useWaitForTransactionReceipt({
    chainId: sepolia.id,
    hash,
    query: {
      enabled: Boolean(hash),
    },
  });

  useEffect(() => {
    if (receipt?.status === "success" && canRead) {
      refetch();
    }
  }, [canRead, receipt?.status, refetch]);

  const handleCounterAddressChange = (value: string) => {
    setCounterAddressInput(value);
  };

  const handleUseMyCounterContract = () => {
    if (!mySepoliaCounterContract.address) {
      return;
    }

    setCounterAddressInput(mySepoliaCounterContract.address);
  };

  const handleSetNumberInputChange = (value: string) => {
    setSetNumberInput(value);
  };

  const handleClearCounterAddress = () => {
    setCounterAddressInput("");
  };

  const handleSwitchToSepolia = () => {
    switchChain({ chainId: sepolia.id });
  };

  const handleReadCounter = () => {
    if (!canRead) {
      return;
    }

    refetch();
  };

  const handleIncrement = () => {
    if (!counterAddress || !isSepolia) {
      return;
    }

    setLastWriteAction("increment");
    writeContract({
      address: counterAddress,
      abi: counterAbi,
      functionName: "increment",
      chainId: sepolia.id,
    });
  };

  const handleSetNumber = () => {
    if (!counterAddress || !isSepolia || parsedSetNumber === undefined) {
      return;
    }

    setLastWriteAction("setNumber");
    writeContract({
      address: counterAddress,
      abi: counterAbi,
      functionName: "setNumber",
      args: [parsedSetNumber],
      chainId: sepolia.id,
    });
  };

  const runtimeError =
    readError ??
    writeError ??
    receiptError ??
    switchChainError ??
    (addressError ? new Error(addressError) : null) ??
    (setNumberError ? new Error(setNumberError) : null);

  const isReading = isReadLoading || isReadFetching;
  const canIncrement =
    canRead && !isReading && !isWritePending && !isConfirming;
  const canSetNumber =
    canRead &&
    parsedSetNumber !== undefined &&
    !isReading &&
    !isWritePending &&
    !isConfirming;
  const hasMyCounterContract = Boolean(mySepoliaCounterContract.address);
  const isUsingMyCounterContract =
    counterAddress === mySepoliaCounterContract.address;
  const lastWriteActionLabel =
    lastWriteAction === "setNumber" ? "setNumber" : "increment";

  const statusLabel = !isConnected
    ? "请先连接钱包"
    : !isSepolia
      ? "请先切换到 Sepolia"
      : !hasAddressInput
        ? "请输入 Counter 合约地址"
      : addressError
          ? "Counter 合约地址格式不正确"
          : isWritePending
            ? "等待钱包签名"
            : isConfirming
              ? "交易已发送，等待链上确认"
              : receipt
                ? receipt.status === "success"
                  ? `${lastWriteActionLabel} 调用成功，number 已刷新`
                  : "交易执行失败"
                : isReading
                  ? "正在读取 number"
                  : numberValue !== undefined
                    ? "读取成功，可以继续写入"
                    : "准备读取 Counter";

  return {
    canIncrement,
    canRead,
    canSetNumber,
    counterAddress,
    counterAddressInput,
    handleSetNumber,
    handleSetNumberInputChange,
    handleUseMyCounterContract,
    hasMyCounterContract,
    isUsingMyCounterContract,
    myCounterExplorerUrl: mySepoliaCounterContract.explorerUrl,
    numberLabel: formatCounterValue(numberValue),
    errorMessage: runtimeError ? parseContractError(runtimeError) : undefined,
    explorerUrl: hash ? `https://sepolia.etherscan.io/tx/${hash}` : undefined,
    handleClearCounterAddress,
    handleCounterAddressChange,
    handleIncrement,
    handleReadCounter,
    handleSwitchToSepolia,
    hasAddressInput,
    isConfirming,
    isConnected,
    isReading,
    isSepolia,
    isSwitchPending,
    isWritePending,
    myCounterAddress: mySepoliaCounterContract.address,
    myCounterLabel: mySepoliaCounterContract.label,
    setNumberInput,
    statusLabel,
    transactionHash: hash as Hash | undefined,
  };
}
