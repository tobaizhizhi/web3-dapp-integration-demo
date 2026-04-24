export function parseContractError(error: unknown) {
  const rawMessage =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : "合约读取失败，请检查地址和网络。";

  const message = rawMessage.trim();
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid address")) {
    return "合约地址格式不正确，请输入 0x 开头的有效地址。";
  }

  if (
    normalized.includes("user rejected") ||
    normalized.includes("user denied") ||
    normalized.includes("rejected the request")
  ) {
    return "你在钱包里取消了这次操作，所以没有发送交易。";
  }

  if (
    normalized.includes("insufficient funds") ||
    normalized.includes("exceeds the balance")
  ) {
    return "Sepolia ETH 余额不足，写入合约需要少量测试 ETH 支付 gas。";
  }

  if (
    normalized.includes("execution reverted") ||
    normalized.includes("contract function execution reverted")
  ) {
    return "合约调用被 revert，这个地址可能不是当前页面需要的目标合约。";
  }

  if (
    normalized.includes("could not decode result data") ||
    normalized.includes("returned no data")
  ) {
    return "这个地址没有返回预期的合约数据，可能不是当前页面需要的目标合约。";
  }

  if (
    normalized.includes("chain not configured") ||
    normalized.includes("chain mismatch")
  ) {
    return "当前网络不是 Sepolia，请先切换网络。";
  }

  return message || "合约交互失败，请检查地址、网络和钱包状态。";
}
