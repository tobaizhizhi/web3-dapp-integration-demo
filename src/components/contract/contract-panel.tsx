"use client";

import Link from "next/link";

import { AlertBox } from "@/components/ui/alert-box";
import { Button } from "@/components/ui/button";
import { InfoCard } from "@/components/ui/info-card";
import { PanelCard } from "@/components/ui/panel-card";
import { useContractDemo } from "@/hooks/use-contract-demo";

export default function ContractPanel() {
  const {
    canRead,
    contractAddress,
    contractAddressInput,
    errorMessage,
    handleContractAddressChange,
    handleClearContractAddress,
    handleReadContract,
    handleSwitchToSepolia,
    handleUseSampleContract,
    hasContractAddress,
    isConnected,
    isReading,
    isSepolia,
    isSwitchPending,
    isUsingSampleContract,
    ownerAddress,
    readStatusLabel,
    sampleContractAddress,
    sampleContractExplorerUrl,
    sampleContractLabel,
    shortOwnerAddress,
    tokenBalanceLabel,
    tokenDecimalsLabel,
    tokenName,
    tokenSymbol,
  } = useContractDemo();

  return (
    <PanelCard>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
              ERC-20 Read
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              ERC-20 合约读取测试
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-300">
              这一块主要用来测试标准 ERC-20 合约的只读调用，包括代币名称、符号、精度和当前钱包余额。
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
            连接 MetaMask 后，就能读取当前钱包的代币余额。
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
                  htmlFor="erc20-contract-address"
                  className="text-sm font-medium text-zinc-200"
                >
                  ERC-20 合约地址
                </label>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  这里是只读调用，不会发起交易，也不会消耗 gas。
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/5 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-medium text-cyan-100">
                      可以先用 {sampleContractLabel} 做测试
                    </p>
                    <p className="mt-2 break-all font-mono text-xs leading-6 text-cyan-100/80">
                      {sampleContractAddress}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      onClick={handleUseSampleContract}
                      variant="secondary"
                      className="rounded-2xl"
                    >
                      {isUsingSampleContract ? "已填入示例" : "填入示例地址"}
                    </Button>
                    <a
                      href={sampleContractExplorerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                    >
                      查看合约
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="erc20-contract-address"
                  type="text"
                  value={contractAddressInput}
                  onChange={(event) =>
                    handleContractAddressChange(event.target.value)
                  }
                  placeholder="0x..."
                  className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-300/50"
                />
                <Button
                  onClick={handleReadContract}
                  disabled={!canRead || isReading}
                  className="rounded-2xl"
                >
                  {isReading ? "读取中..." : "刷新读取"}
                </Button>
                <Button
                  onClick={handleClearContractAddress}
                  disabled={!hasContractAddress}
                  variant="ghost"
                  className="rounded-2xl"
                >
                  清空
                </Button>
              </div>

              <div className="rounded-2xl border border-dashed border-white/10 bg-white/3 p-4 text-sm leading-7 text-zinc-300">
                当前余额查询对象：
                <span className="ml-2 font-mono text-zinc-100">{ownerAddress}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <InfoCard label="当前钱包" value={shortOwnerAddress} mono />
            <InfoCard label="读取状态" value={readStatusLabel} />
            <InfoCard label="合约地址" value={contractAddress ?? "--"} mono />
            <InfoCard label="代币余额" value={tokenBalanceLabel} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard label="Token Name" value={tokenName} />
          <InfoCard label="Symbol" value={tokenSymbol} />
          <InfoCard label="Decimals" value={tokenDecimalsLabel} />
        </div>
      </div>
    </PanelCard>
  );
}
