export function parseTransactionError(error: unknown) {
  const rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "交易失败，请稍后重试。";

  const message = rawMessage.trim();
  const normalized = message.toLowerCase();

  if (
    normalized.includes("user rejected") ||
    normalized.includes("user denied") ||
    normalized.includes("rejected the request") ||
    normalized.includes("denied transaction")
  ) {
    return "你取消了这次钱包签名。";
  }

  if (normalized.includes("insufficient funds")) {
    return "余额不足，无法支付这笔测试交易和 gas 费用。";
  }

  if (
    normalized.includes("connector not connected") ||
    normalized.includes("not connected")
  ) {
    return "钱包还没有连接，请先回到钱包页连接 MetaMask。";
  }

  if (
    normalized.includes("chain mismatch") ||
    normalized.includes("chain not configured") ||
    normalized.includes("switch network")
  ) {
    return "当前网络不是 Sepolia，请先切换网络。";
  }

  if (
    normalized.includes("intrinsic gas too low") ||
    normalized.includes("gas required exceeds allowance")
  ) {
    return "Gas 估算失败，这次交易没有正常发出。";
  }

  return message || "交易失败，请稍后重试。";
}
