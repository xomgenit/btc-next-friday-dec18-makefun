import { mkdirSync, writeFileSync } from "node:fs";

// Thesis (checked 13 Dec 2026): BTC ~$47,600 after nine red weeks and
// extreme fear, yet US spot ETFs still netted a strong inflow week
// (Dec 7-11) despite the Dec 11 outflow. That persistent bid, meeting
// thinning pre-holiday liquidity into Friday Dec 18, argues for a
// grind through the $48,900 resistance rather than another flush.
const price = "$49,120";
const date = "Friday, Dec 18";
const reason =
  "ETF buyers absorbed the Dec 11 outflow for a strong net-inflow week, " +
  "and that bid meets thin pre-holiday liquidity";

const line = `${price} on ${date}: ${reason}.`;

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
