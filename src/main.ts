import { readFileSync } from "node:fs";
import { total, type Line } from "../libs/core/src/cart.ts";
import { toPay } from "./checkout.ts";
import { format } from "../libs/core/src/money.ts";

const products = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8"));
const lines: Line[] = products.map(({ name, price }) => ({ name, price, quantity: 1 }));

for (const line of lines) console.log(line.name.padEnd(12), format(line.price));
console.log("Total".padEnd(12), format(total(lines)));
console.log("To pay".padEnd(12), format(toPay(total(lines))));
