# Contributing

The tracker is only as good as its sources. A change is accepted when anyone can open the cited page and see the claim.

## Rules for an entry

- **Primary sources first.** The chain's own blog, documentation, release notes, improvement proposal, or code. A news article is marked `"secondary": true`. When only press reports exist, the summary says so.
- **No public plan needs no source.** An absence can't be cited; the summary says what was looked for.
- **Say what is true today.** "Live" means a user can use a post-quantum signature on mainnet now. A roadmap is "Research"; a merged or draft proposal that doesn't run anywhere is "Proposal".
- **Dates as YYYY-MM-DD**, for when the source was published or the event happened.
- **Plain, specific wording.** Name the scheme (ML-DSA-65, Falcon-1024, XMSS, SPHINCS+), the version and the date.

## Making a change

1. Edit `data/chains.json`.
2. Run `node scripts/build.mjs` to check the data and regenerate the table in the README.
3. Open a pull request saying what changed and why, with the link that shows it.

Spotted something wrong but don't have time for a pull request? Open an issue with the chain and the source.
