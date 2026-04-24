import Link from "next/link";

import TransactionPanel from "@/components/transaction/transaction-panel";

export default function TransactionPage() {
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
              Transaction
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Sepolia 自转账测试
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              我把收款地址固定成当前钱包地址，这样可以在比较安全的前提下，把一笔交易从签名到确认的流程完整走一遍。
            </p>
          </div>
        </div>

        <TransactionPanel />
      </div>
    </main>
  );
}
