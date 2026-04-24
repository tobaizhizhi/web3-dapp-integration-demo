"use client";

import { AlertBox } from "@/components/ui/alert-box";
import { Button } from "@/components/ui/button";
import { InfoCard } from "@/components/ui/info-card";
import { PanelCard } from "@/components/ui/panel-card";
import { useWalletPanel } from "@/hooks/use-wallet-panel";

const statusMap: Record<string, string> = {
  connected: "已连接",
  connecting: "连接中",
  disconnected: "未连接",
  reconnecting: "重连中",
};

export default function WalletPanel() {
  const {
    balanceLabel,
    chainLabel,
    connectorLabel,
    errorMessage,
    hasMetaMask,
    isConnected,
    isConnectPending,
    isDisconnectPending,
    isSepolia,
    isSwitchPending,
    networkStatusLabel,
    shortAddress,
    statusLabel,
    handleConnect,
    handleDisconnect,
    handleSwitchToSepolia,
  } = useWalletPanel();

  return (
    <PanelCard>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">
              Wallet
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">
              MetaMask 连接状态
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-300">
              这里主要测试钱包连接、网络检查和余额读取，后面的交易页和合约页都会依赖这些基础信息。
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {isConnected ? (
              <Button
                onClick={handleDisconnect}
                disabled={isDisconnectPending}
                variant="ghost"
              >
                {isDisconnectPending ? "断开中..." : "断开连接"}
              </Button>
            ) : (
              <Button
                onClick={handleConnect}
                disabled={!hasMetaMask || isConnectPending}
              >
                {isConnectPending ? "连接中..." : "连接 MetaMask"}
              </Button>
            )}

            {isConnected && !isSepolia ? (
              <Button
                onClick={handleSwitchToSepolia}
                disabled={isSwitchPending}
                variant="secondary"
              >
                {isSwitchPending ? "切换中..." : "切换到 Sepolia"}
              </Button>
            ) : null}
          </div>
        </div>

        {!hasMetaMask ? (
          <AlertBox>
            当前浏览器没有检测到 MetaMask，安装扩展后再回来连接会更顺。
          </AlertBox>
        ) : null}

        {errorMessage ? (
          <AlertBox variant="error">{errorMessage}</AlertBox>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <InfoCard
            label="连接状态"
            value={statusMap[statusLabel] ?? statusLabel}
          />
          <InfoCard label="网络检查" value={networkStatusLabel} />
          <InfoCard label="钱包地址" value={shortAddress} mono />
          <InfoCard label="当前网络" value={chainLabel} />
          <InfoCard label="余额" value={balanceLabel} />
          <InfoCard label="连接器" value={connectorLabel} />
        </div>
      </div>
    </PanelCard>
  );
}
