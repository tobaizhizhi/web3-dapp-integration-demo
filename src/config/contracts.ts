import { getAddress, isAddress, type Address } from "viem";

const myCounterAddressInput = "0xC7E586Db6d0Bb3E9093A2C43827b8635B4dFa8F2";
const myCounterAddress =
  myCounterAddressInput && isAddress(myCounterAddressInput)
    ? getAddress(myCounterAddressInput)
    : undefined;

export const sepoliaUsdcContract = {
  address: "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238" as Address,
  explorerUrl:
    "https://sepolia.etherscan.io/address/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238",
  label: "Sepolia USDC",
};

export const mySepoliaCounterContract = {
  address: myCounterAddress,
  explorerUrl: myCounterAddress
    ? `https://sepolia.etherscan.io/address/${myCounterAddress}`
    : undefined,
  label: "我的 Counter",
};
