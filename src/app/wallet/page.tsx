import Link from "next/link";

import WalletPanel from "@/components/wallet/wallet-panel";

export default function WalletPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-5">
          <Link
            href="/"
            className="w-fit rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
          >
            返回首页
          </Link>

          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              Wallet
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              钱包连接和网络状态测试
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              这一页主要负责连接 MetaMask、识别当前网络、切换到 Sepolia，以及读取当前钱包的测试网余额。
            </p>
          </div>
        </div>

        <WalletPanel />
      </div>
    </main>
  );
}
