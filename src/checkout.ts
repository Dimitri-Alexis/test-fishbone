import type { Cents } from "../libs/core/src/money.ts";

const SHIPPING: Cents = 500;
const FREE_FROM: Cents = 5000;

export function toPay(amount: Cents): Cents {
  const discounted = Math.round(amount * 0.9);
  const shipping = discounted >= FREE_FROM ? 0 : SHIPPING;
  return discounted + shipping;
}
