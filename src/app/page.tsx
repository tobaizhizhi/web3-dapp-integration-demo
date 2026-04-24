import Link from "next/link";

const features = [
  {
    title: "钱包页",
    href: "/wallet",
    description: "连接和断开 MetaMask，查看地址、网络状态和 Sepolia 余额。",
  },
  {
    title: "交易页",
    href: "/transaction",
    description: "给当前钱包自己发起一笔测试交易，查看交易哈希和确认状态。",
  },
  {
    title: "合约页",
    href: "/contract",
    description: "读取 ERC-20 信息，并测试 Counter 合约的读取和写入。",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 py-16 sm:px-10">
        <section className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
            Sepolia Wallet Lab
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            一个 Sepolia Web3 交互练习项目
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            这个项目主要用来练习 Web3 前端里最基础的几个流程，包括钱包连接、Sepolia
            测试交易、ERC-20 合约读取，以及简单 Counter 合约的读写。
          </p>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-300/60 hover:bg-white/8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">{item.title}</h2>
                <span className="text-cyan-300 transition group-hover:translate-x-1">
                  →
                </span>
              </div>
              <p className="mt-4 leading-7 text-zinc-300">{item.description}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
