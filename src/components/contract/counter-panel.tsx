"use client";

import Link from "next/link";

import { AlertBox } from "@/components/ui/alert-box";
import { Button } from "@/components/ui/button";
import { InfoCard } from "@/components/ui/info-card";
import { PanelCard } from "@/components/ui/panel-card";
import { useCounterContract } from "@/hooks/use-counter-contract";

export default function CounterPanel() {
  const {
    canIncrement,
    canRead,
    canSetNumber,
    counterAddress,
    counterAddressInput,
    errorMessage,
    explorerUrl,
    handleClearCounterAddress,
    handleCounterAddressChange,
    handleIncrement,
    handleReadCounter,
    handleSetNumber,
    handleSetNumberInputChange,
    handleSwitchToSepolia,
    handleUseMyCounterContract,
    hasAddressInput,
    hasMyCounterContract,
    isConfirming,
    isConnected,
    isReading,
    isSepolia,
    isSwitchPending,
    isUsingMyCounterContract,
    isWritePending,
    myCounterAddress,
    myCounterExplorerUrl,
    myCounterLabel,
    numberLabel,
    setNumberInput,
    statusLabel,
    transactionHash,
  } = useCounterContract();

  return (
    <PanelCard>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
              Counter Contract
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              Counter 合约读写测试
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-300">
              这里对应的是我自己部署的 Counter 合约。可以读取 `number`，也可以测试
              `setNumber` 和 `increment` 这两个写入方法。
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
            连接 MetaMask，再回来测试 Counter 合约写入。
          </AlertBox>
        ) : null}

        {errorMessage ? (
          <AlertBox variant="error">{errorMessage}</AlertBox>
        ) : null}

        <div className="rounded-3xl border border-white/10 bg-zinc-950/60 p-6">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="counter-contract-address"
                  className="text-sm font-medium text-zinc-200"
                >
                  Counter 合约地址
                </label>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  把你部署在 Sepolia 上的 Counter 合约地址填到这里，然后就可以测试读取和写入。
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/5 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-medium text-cyan-100">
                      常用地址：{myCounterLabel}
                    </p>
                    <p className="mt-2 break-all font-mono text-xs leading-6 text-cyan-100/80">
                      {myCounterAddress ?? "还没配置，请先去 src/config/contracts.ts 里填写。"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      onClick={handleUseMyCounterContract}
                      disabled={!hasMyCounterContract}
                      variant="secondary"
                      className="rounded-2xl"
                    >
                      {isUsingMyCounterContract
                        ? "已填入我的 Counter"
                        : "填入我的 Counter 地址"}
                    </Button>
                    {myCounterExplorerUrl ? (
                      <a
                        href={myCounterExplorerUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-2xl border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                      >
                        查看合约
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="counter-contract-address"
                  type="text"
                  value={counterAddressInput}
                  onChange={(event) =>
                    handleCounterAddressChange(event.target.value)
                  }
                  placeholder="0x..."
                  className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-300/50"
                />
                <Button
                  onClick={handleReadCounter}
                  disabled={!canRead || isReading}
                  className="rounded-2xl"
                >
                  {isReading ? "读取中..." : "读取 number"}
                </Button>
                <Button
                  onClick={handleClearCounterAddress}
                  disabled={!hasAddressInput}
                  variant="ghost"
                  className="rounded-2xl"
                >
                  清空
                </Button>
              </div>

              <div className="rounded-2xl border border-dashed border-white/10 bg-white/3 p-4">
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">
                      写入操作：setNumber(uint256)
                    </p>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">
                      输入一个非负整数，发送交易后会把合约里的 `number` 直接改成这个值。
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={setNumberInput}
                      onChange={(event) =>
                        handleSetNumberInputChange(event.target.value)
                      }
                      placeholder="0"
                      className="w-full rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-300/50"
                    />
                    <Button
                      onClick={handleSetNumber}
                      disabled={!canSetNumber}
                      variant="secondary"
                      className="rounded-2xl"
                    >
                      {isWritePending && !isConfirming ? "等待签名..." : "调用 setNumber"}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-cyan-300/20 bg-cyan-300/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-cyan-100">
                    写入操作：increment()
                  </p>
                  <p className="mt-2 text-sm leading-7 text-cyan-100/75">
                    这个操作会让 `number` 加 1，需要 MetaMask 签名，也会消耗少量 Sepolia 测试 ETH。
                  </p>
                </div>
                <Button
                  onClick={handleIncrement}
                  disabled={!canIncrement}
                  className="rounded-2xl"
                >
                  {isWritePending
                    ? "等待签名..."
                    : isConfirming
                      ? "确认中..."
                      : "number + 1"}
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              <InfoCard label="当前 number" value={numberLabel} />
              <InfoCard label="交互状态" value={statusLabel} />
              <InfoCard label="Counter 地址" value={counterAddress ?? "--"} mono />
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <InfoCard
            label="写入交易哈希"
            value={transactionHash ?? "还没有发起写入交易"}
            mono
          />

          {explorerUrl ? (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noreferrer"
              className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
            >
              在 Sepolia Etherscan 查看写入交易
            </a>
          ) : null}
        </div>
      </div>
    </PanelCard>
  );
}
