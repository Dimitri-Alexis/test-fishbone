import type { Cents } from "../libs/core/src/money.ts";

const SHIPPING: Cents = 500;
const FREE_FROM: Cents = 5000;

export function toPay(amount: Cents): Cents {
  if (amount === 0) return 0;
  const shipping = amount > FREE_FROM ? 0 : SHIPPING;
  return amount + shipping;
}
