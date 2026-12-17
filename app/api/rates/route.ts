import { NextResponse } from "next/server";

const XOF_PER_EUR = 655.957;
const FALLBACK_EUR_USD = 1.158;

export async function GET() {
  try {
    const response = await fetch(
      "https://api.frankfurter.app/latest?from=EUR&to=USD",
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) throw new Error("Exchange-rate request failed");

    const data = (await response.json()) as { rates?: { USD?: number } };
    const eurUsd = Number(data.rates?.USD);
    if (!Number.isFinite(eurUsd) || eurUsd <= 0) throw new Error("Invalid USD rate");

    return NextResponse.json({
      xofPerEur: XOF_PER_EUR,
      eurUsd,
      xofToEur: 1 / XOF_PER_EUR,
      xofToUsd: eurUsd / XOF_PER_EUR,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({
      xofPerEur: XOF_PER_EUR,
      eurUsd: FALLBACK_EUR_USD,
      xofToEur: 1 / XOF_PER_EUR,
      xofToUsd: FALLBACK_EUR_USD / XOF_PER_EUR,
      updatedAt: new Date().toISOString(),
      fallback: true,
    });
  }
}
