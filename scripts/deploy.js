import hre from "hardhat";

async function main() {
  if (!process.env.RPC_URL?.trim()) {
    throw new Error("RPC_URL is required; refusing to deploy against the implicit localhost fallback.");
  }
  if (!/^0x[a-fA-F0-9]{64}$/.test(process.env.PRIVATE_KEY || "")) {
    throw new Error("PRIVATE_KEY must be a 32-byte 0x-prefixed hex value.");
  }
  const expectedChainId = Number(process.env.CHAIN_ID || "11155111");
  if (!Number.isSafeInteger(expectedChainId) || expectedChainId <= 0) {
    throw new Error("CHAIN_ID must be a positive safe integer.");
  }
  const { ethers } = await hre.network.create();
  const network = await ethers.provider.getNetwork();
  if (network.chainId !== BigInt(expectedChainId)) {
    throw new Error(`Connected chain ID ${network.chainId} does not match expected CHAIN_ID ${expectedChainId}.`);
  }
  const claimAmountInput = process.env.CLAIM_AMOUNT_ETH || "0.001";
  const cooldownInput = process.env.COOLDOWN_SECONDS || "86400";
  if (!/^\d+(\.\d+)?$/.test(claimAmountInput) || !Number.isFinite(Number(claimAmountInput)) || Number(claimAmountInput) <= 0 || (claimAmountInput.split(".")[1] || "").length > 18) {
    throw new Error("CLAIM_AMOUNT_ETH must be a positive decimal amount.");
  }
  if (!/^\d+$/.test(cooldownInput)) {
    throw new Error("COOLDOWN_SECONDS must be a positive integer.");
  }
  const cooldown = Number(cooldownInput);
  if (!Number.isSafeInteger(cooldown) || cooldown <= 0) {
    throw new Error("COOLDOWN_SECONDS must be a positive safe integer.");
  }

  const claimAmount = ethers.parseEther(claimAmountInput);
  if (claimAmount <= 0n) {
    throw new Error("CLAIM_AMOUNT_ETH is below the smallest supported unit.");
  }
  const Factory = await ethers.getContractFactory("TestnetFaucet");
  const faucet = await Factory.deploy(claimAmount, cooldown);
  await faucet.waitForDeployment();
  console.log("TestnetFaucet:", await faucet.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
