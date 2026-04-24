import { parseAbi } from "viem";

export const counterAbi = parseAbi([
  "function number() view returns (uint256)",
  "function setNumber(uint256 newNumber)",
  "function increment()",
]);
