"use client";

import { useEffect, useState } from "react";

type CurrencyPriceProps = {
  amountXof: number;
  className?: string;
};

type Rates = {
  xofToEur: number;
  xofToUsd: number;
};

const FALLBACK_RATES: Rates = {
  xofToEur: 1 / 655.957,
  xofToUsd: 0.00176526,
};

function formatMoney(value: number, currency: "EUR" | "USD") {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function CurrencyPrice({ amountXof, className = "" }: CurrencyPriceProps) {
  const [rates, setRates] = useState<Rates>(FALLBACK_RATES);

  useEffect(() => {
    let active = true;

    fetch("/api/rates")
      .then((response) => response.json())
      .then((data: Rates) => {
        if (
          active &&
          Number.isFinite(data.xofToEur) &&
          Number.isFinite(data.xofToUsd) &&
          data.xofToEur > 0 &&
          data.xofToUsd > 0
        ) {
          setRates(data);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const eur = amountXof * rates.xofToEur;
  const usd = amountXof * rates.xofToUsd;

  return (
    <div
      className={`price-currencies ${className}`.trim()}
      style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}
      aria-label={`Prix : ${amountXof.toLocaleString("fr-FR")} FCFA, environ ${formatMoney(eur, "EUR")}, environ ${formatMoney(usd, "USD")}`}
    >
      <span style={{ whiteSpace: "nowrap" }}>
        {amountXof.toLocaleString("fr-FR")} FCFA
      </span>
      <span
        style={{
          fontSize: "0.78em",
          fontWeight: 600,
          opacity: 0.72,
          whiteSpace: "nowrap",
        }}
      >
        ≈ {formatMoney(eur, "EUR")} · ≈ {formatMoney(usd, "USD")}
      </span>
    </div>
  );
}
