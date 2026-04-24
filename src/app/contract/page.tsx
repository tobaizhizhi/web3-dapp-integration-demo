import Link from "next/link";

import ContractPanel from "@/components/contract/contract-panel";
import CounterPanel from "@/components/contract/counter-panel";

export default function ContractPage() {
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
              Contract
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              合约读取和写入测试
            </h1>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              这一页分成两部分，上半部分读取 ERC-20 合约信息，下半部分读取和写入我自己部署的 Counter 合约。
            </p>
          </div>
        </div>

        <ContractPanel />
        <CounterPanel />
      </div>
    </main>
  );
}
