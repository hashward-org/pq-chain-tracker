# Post-quantum chain tracker

Where each major blockchain stands on post-quantum signatures: what runs on mainnet today, what is on a testnet, what is only proposed, and who has no public plan. Every entry cites its sources; press reports are marked as secondary.

This is the data behind the [chain tracker on hashward.org](https://www.hashward.org/tracker), maintained by [Hashward](https://www.hashward.org). Also served as JSON at [`/api/chains`](https://www.hashward.org/api/chains).

## Statuses

| Status | Meaning |
| --- | --- |
| Live | Post-quantum signatures can be used on mainnet today, at least as an opt-in |
| Testnet | Post-quantum signatures run on a test or dev network; mainnet is still classical |
| Proposal | A formal improvement proposal or draft specification exists; not running on a network |
| Research | Published research, a roadmap or stated intent; no formal proposal yet |
| No public plan | No post-quantum plan from the chain's core team was found |

## Chains

<!-- table -->
22 chains, reviewed 2026-12-07: 4 live, 3 testnet, 6 proposal, 6 research, 3 no public plan.

| Chain | Layer | Status | Signature schemes | Sources |
| --- | --- | --- | --- | --- |
| Algorand (ALGO) | L1 | Live | Ed25519 by default; Falcon-1024 accounts opt-in; Falcon state proofs | [1](https://algorand.co/blog/algorand-post-quantum-cryptography-roadmap) [2](https://algorand.co/technology/post-quantum) |
| NEAR (NEAR) | L1 | Live | Ed25519, secp256k1, ML-DSA-65 (opt-in) | [1](https://github.com/near/neps/pull/645) [2](https://www.fireblocks.com/blog/post-quantum-key-rotation-ml-dsa-near) |
| QRL (QRL) | L1 | Live | XMSS (1.x); ML-DSA on the 2.0 testnet | [1](https://www.theqrl.org/blog/celebrating-8-years/) [2](https://www.theqrl.org/press/qrl-launches-testnet-v2-for-its-postquantum-evmfriendly-blockchain/) |
| Starknet (STRK) | L2 | Live | ECDSA over the STARK curve by default; Falcon-512 account contracts opt-in | [1](https://starkware.co/blog/starknets-quantum-edge-starks-and-native-account-abstraction/) [2](https://www.theblock.co/post/406677/starkware-unveils-starknet-post-quantum-roadmap-calling-it-cryptos-strongest-to-date) |
| Polygon PoS (POL) | L1 | Testnet | ECDSA secp256k1 | [1](https://polygon.technology/blog/polygon-post-quantum-readiness) |
| Sui (SUI) | L1 | Testnet | Ed25519, secp256k1, secp256r1, zkLogin | [1](https://www.sui.io/blog/making-sui-quantum-ready) |
| Tron (TRX) | L1 | Testnet | ECDSA secp256k1 | [1](https://github.com/tronprotocol/tips/issues/899) |
| Aptos (APT) | L1 | Proposal | Ed25519 by default; secp256k1, secp256r1, keyless | [1](https://github.com/aptos-foundation/AIPs/pull/642) |
| Bitcoin (BTC) | L1 | Proposal | ECDSA secp256k1; Schnorr (BIP-340) | [1](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) [2](https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki) |
| BNB Chain (BNB) | L1 | Proposal | ECDSA secp256k1; BLS votes | [1](https://www.bnbchain.org/en/blog/bnb-chains-next-steps-in-post-quantum-security) |
| Cosmos SDK (ATOM) | L1 | Proposal | secp256k1 (accounts); Ed25519 (validators) | [1](https://docs.cosmos.network/sdk/next/keys/post-quantum-keys) |
| Ethereum (ETH) | L1 | Proposal | ECDSA secp256k1 (accounts); BLS12-381 (consensus) | [1](https://pq.ethereum.org/) [2](https://blog.ethereum.org/2026/09/07/protocol-priorities) [3](https://eips.ethereum.org/EIPS/eip-8051) |
| Solana (SOL) | L1 | Proposal | Ed25519 | [1](https://www.anza.xyz/blog/solanas-post-quantum-path-in-the-ai-era) [2](https://jumpcrypto.com/resources/quantum-migration-paths-for-solana) |
| Arbitrum One (ARB) | L2 | Research | ECDSA secp256k1 | [1](https://www.aicoin.com/news-flash/3224761) |
| Base (ETH) | L2 | Research | ECDSA secp256k1 | [1](https://cointelegraph.com/interview/base-quantum-security-2027-priority-regulators-warn-risks) |
| Cardano (ADA) | L1 | Research | Ed25519 (plus KES, VRF) | [1](https://www.iog.io/news/cardano-vision-2026-the-research-program-securing-cardano) |
| OP Mainnet (OP) | L2 | Research | ECDSA secp256k1 | [1](https://optimism.io/blog/a-post-quantum-roadmap-for-the-superchain) |
| Polkadot (DOT) | L1 | Research | sr25519, Ed25519, ECDSA | [1](https://forum.polkadot.network/t/post-quantum-cryptography-roadmap-for-polkadot-and-jam/13232) |
| XRP Ledger (XRP) | L1 | Research | secp256k1 ECDSA, Ed25519 | [1](https://ripple.com/insights/post-quantum-readiness-on-the-xrp-ledger/) |
| Avalanche (AVAX) | L1 | No public plan | ECDSA secp256k1 (C-Chain) | [1](https://github.com/avalanche-foundation/ACPs/pull/278) |
| Robinhood Chain (ETH) | L2 | No public plan | ECDSA secp256k1 | [1](https://docs.chainstack.com/reference/robinhood-getting-started) |
| TON (TON) | L1 | No public plan | Ed25519 |  |
<!-- /table -->

Each chain's summary, proposals and notes are in [`data/chains.json`](data/chains.json), described by [`data/chains.schema.json`](data/chains.schema.json).

## Use the data

```sh
curl -s https://raw.githubusercontent.com/hashward-org/pq-chain-tracker/main/data/chains.json | jq '.chains[] | select(.status == "live") | .name'
```

## Contributing

Corrections are welcome, with sources. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The data is licensed under [CC BY 4.0](LICENSE): use it freely, with credit to "Hashward, pq-chain-tracker". The build script is MIT.
