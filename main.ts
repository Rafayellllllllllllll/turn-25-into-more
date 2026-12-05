// Writes one seven-day plan for turning $25 into more money to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Spend $22 today on a 10-pack of USB-C cables, list each at $8 on Marketplace with porch pickup, and keep $3 for gas; if fewer than 4 sell by Wednesday, drop to $5 and sell the rest as a $20 lot Friday.");
