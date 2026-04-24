"use client";

import Link from "next/link";

import { AlertBox } from "@/components/ui/alert-box";
import { Button } from "@/components/ui/button";
import { InfoCard } from "@/components/ui/info-card";
import { PanelCard } from "@/components/ui/panel-card";
import { useTransactionDemo } from "@/hooks/use-transaction-demo";

export default function TransactionPanel() {
  const {
    amountInput,
    balanceLabel,
    canSubmit,
    errorMessage,
    explorerUrl,
    handleAmountChange,
    handleSendTransaction,
    handleSwitchToSepolia,
    isConnected,
    isReceiptLoading,
    isSendPending,
    isSepolia,
    isSwitchPending,
    recipientAddress,
    shortAddress,
    transactionHash,
    transactionStatusLabel,
    transactionValueLabel,
  } = useTransactionDemo();

  return (
    <PanelCard>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
              Transaction
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              自转账流程测试
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-300">
              这里把收款地址固定成当前钱包地址，主要是为了测试签名、广播、交易哈希和链上确认这条流程。
            </p>
          </div>

          {!isSepolia && isConnected ? (
            <Button
              onClick={handleSwitchToSepolia}
              disabled={isSwitchPending}
              variant="secondary"
            >
              {isSwitchPending ? "切换中..." : "切换到 Sepolia"}
            </Button>
          ) : null}
        </div>

        {!isConnected ? (
          <AlertBox>
            当前还没有连接钱包，先去
            <Link href="/wallet" className="mx-1 underline underline-offset-4">
              钱包页
            </Link>
            完成 MetaMask 连接会更顺。
          </AlertBox>
        ) : null}

        {errorMessage ? (
          <AlertBox variant="error">{errorMessage}</AlertBox>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-zinc-950/60 p-6">
            <div className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="self-transfer-amount"
                  className="text-sm font-medium text-zinc-200"
                >
                  转账金额
                </label>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  可以先输入 `0` 做测试，重点不是转账本身，而是把交易发送和确认流程跑通。
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="self-transfer-amount"
                  type="text"
                  inputMode="decimal"
                  value={amountInput}
                  onChange={(event) => handleAmountChange(event.target.value)}
                  placeholder="0"
                  className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-300/50"
                />
                <Button
                  onClick={handleSendTransaction}
                  disabled={!canSubmit}
                  className="rounded-2xl"
                >
                  {isSendPending
                    ? "等待签名..."
                    : isReceiptLoading
                      ? "等待确认..."
                      : "发起自转账"}
                </Button>
              </div>

              <div className="rounded-2xl border border-dashed border-white/10 bg-white/3 p-4 text-sm leading-7 text-zinc-300">
                收款地址固定为当前钱包地址：
                <span className="ml-2 font-mono text-zinc-100">{recipientAddress}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <InfoCard label="当前钱包" value={shortAddress} mono />
            <InfoCard label="Sepolia 余额" value={balanceLabel} />
            <InfoCard label="交易金额" value={transactionValueLabel} />
            <InfoCard label="交易状态" value={transactionStatusLabel} />
          </div>
        </div>

        <div className="grid gap-4">
          <InfoCard
            label="交易哈希"
            value={transactionHash ?? "还没有发起交易"}
            mono
          />

          {explorerUrl ? (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noreferrer"
              className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
            >
              在 Sepolia Etherscan 查看交易
            </a>
          ) : null}
        </div>
      </div>
    </PanelCard>
  );
}
