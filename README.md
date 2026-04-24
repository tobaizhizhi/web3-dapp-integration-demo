# Sepolia Wallet Lab

这是一个 Web3 前端练习项目，主要放在 Ethereum Sepolia 测试网上。

我想通过这个项目把几个最基础但也最重要的流程串起来：

- 钱包连接
- 网络切换
- 交易发送
- 合约读取
- 简单合约写入

项目现在已经可以完成一个比较完整的演示流程，不再只是单独的页面练习。

## 在线演示

项目已经部署到 Vercel，可以直接访问：

- 首页：https://web3-dapp-integration-demo.vercel.app/
- 合约页：https://web3-dapp-integration-demo.vercel.app/contract

如果要完整演示，建议从首页进入，然后依次测试钱包连接、交易发送和合约交互。

## 项目功能

- 连接和断开 MetaMask
- 显示当前钱包地址、网络和 Sepolia 余额
- 如果当前网络不是 Sepolia，可以一键切换
- 发起一笔给自己地址的测试交易
- 查看交易哈希和交易确认状态
- 读取 Sepolia 上 ERC-20 合约的 `name`、`symbol`、`decimals`、`balanceOf`
- 读取和写入 Counter 合约的 `number`
- 调用 Counter 合约的 `setNumber`
- 调用 Counter 合约的 `increment`

## 技术栈

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- wagmi
- viem
- TanStack Query

## 页面说明

`/`

项目首页，用来展示整个项目的入口。

`/wallet`

钱包页，主要测试 MetaMask 连接、网络识别、Sepolia 切换和余额读取。

`/transaction`

交易页，固定给当前钱包自己转账，用来练习一笔交易从签名到上链确认的完整流程。

`/contract`

合约页分成两部分：

- 上半部分读取 ERC-20 合约信息
- 下半部分读取和写入我自己部署的 Counter 合约

## 本地运行

先安装依赖：

```bash
npm install
```

启动开发环境：

```bash
npm run dev
```

打开浏览器访问：

```bash
http://localhost:3000
```

## 使用说明

建议按下面的顺序演示：

1. 先进入 `/wallet` 连接 MetaMask
2. 确认网络切换到 Sepolia
3. 在 `/transaction` 页面发起一笔自转账测试
4. 在 `/contract` 页面先测试 ERC-20 合约读取
5. 再测试 Counter 合约的读取和写入

## ERC-20 读取说明

合约页上半部分需要填的是 Sepolia 上 ERC-20 合约地址，不是钱包地址。

项目里内置了一个示例地址，可以直接测试：

```text
0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238
```

这个地址是 Sepolia 上的 USDC 合约地址，适合用来测试只读调用。

## Counter 合约说明

合约页下半部分需要填的是你自己部署出来的 Counter 合约地址。

这个项目对应的 Counter 合约代码在：

[`contracts/Counter.sol`](./contracts/Counter.sol)

当前使用的合约接口是：

```solidity
// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

contract Counter {
    uint256 public number;

    function setNumber(uint256 newNumber) public {
        number = newNumber;
    }

    function increment() public {
        number++;
    }
}
```

部署完成后，可以在页面里测试三件事：

- 读取 `number`
- 调用 `setNumber`
- 调用 `increment`

其中：

- 读取不消耗 gas
- 写入会弹出 MetaMask 签名
- 写入需要少量 Sepolia 测试 ETH
