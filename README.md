# EthereumFaucet

A compact EVM testnet faucet project built with Hardhat 3.

## Features
- Configurable claim amount
- First claim is available immediately; subsequent claims are protected by a per-address cooldown
- Overflow-safe cooldown arithmetic
- Owner-controlled settings and emergency withdrawal
- Receives native testnet ETH directly
- No private key is stored in the repository

## Quick start
```bash
npm install
cp .env.example .env
npm run compile
npm run deploy
```

Use this only with testnet funds unless you have independently audited the contract for your intended environment.

---

## More from SamAlpha1

Before running unfamiliar GitHub or Web3 code, scan the account and its public repositories with **[GitHub Trust Auditor](https://samalpha1.github.io/GitHubTrustAuditor/)**.

Maintained by **[SamAlpha1](https://github.com/SamAlpha1)** · Follow **[@samalpha_ on X](https://x.com/samalpha_)**
