"use client";

import { useMemo, useState } from "react";

const devExRate = 0.0035;

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

export function RevenueCalculator() {
  const [dau, setDau] = useState(1000);
  const [payerRate, setPayerRate] = useState(2.5);
  const [arppu, setArppu] = useState(450);
  const [premiumRobux, setPremiumRobux] = useState(1200);

  const results = useMemo(() => {
    const dailyPaidRobux = dau * (payerRate / 100) * arppu;
    const dailyPremiumRobux = premiumRobux;
    const dailyRobux = dailyPaidRobux + dailyPremiumRobux;
    const monthlyRobux = dailyRobux * 30;
    const monthlyUsd = monthlyRobux * devExRate;

    return {
      conservative: monthlyUsd * 0.65,
      expected: monthlyUsd,
      ambitious: monthlyUsd * 1.45,
      monthlyRobux
    };
  }, [arppu, dau, payerRate, premiumRobux]);

  return (
    <div className="panel tool-panel" id="calculator">
      <div className="section-head">
        <div>
          <span className="panel-kicker">Robux and DevEx model</span>
          <h2>Revenue Calculator</h2>
          <p>
            Estimate monthly DevEx value from paid items and Premium engagement.
            Use it for planning, not as a promise of actual earnings.
          </p>
        </div>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="dau">Daily active users</label>
          <input
            id="dau"
            min="0"
            type="number"
            value={dau}
            onChange={(event) => setDau(Number(event.target.value))}
          />
          <small>Use a realistic launch-week average, not a peak hour spike.</small>
        </div>
        <div className="field">
          <label htmlFor="payerRate">Paying user rate (%)</label>
          <input
            id="payerRate"
            min="0"
            step="0.1"
            type="number"
            value={payerRate}
            onChange={(event) => setPayerRate(Number(event.target.value))}
          />
          <small>Early games often model this between 1% and 4%.</small>
        </div>
        <div className="field">
          <label htmlFor="arppu">Average Robux per payer</label>
          <input
            id="arppu"
            min="0"
            type="number"
            value={arppu}
            onChange={(event) => setArppu(Number(event.target.value))}
          />
          <small>Include game passes, products, bundles, and repeat buys.</small>
        </div>
        <div className="field">
          <label htmlFor="premium">Daily Premium payout Robux</label>
          <input
            id="premium"
            min="0"
            type="number"
            value={premiumRobux}
            onChange={(event) => setPremiumRobux(Number(event.target.value))}
          />
          <small>Keep this conservative until retention data exists.</small>
        </div>
      </div>

      <div className="result-grid" aria-live="polite">
        <div className="result result-muted">
          <span className="muted">Conservative</span>
          <b>{money(results.conservative)}</b>
          <span className="muted">monthly DevEx estimate</span>
        </div>
        <div className="result result-primary">
          <span className="muted">Expected</span>
          <b>{money(results.expected)}</b>
          <span className="muted">
            {Math.round(results.monthlyRobux).toLocaleString()} Robux/month
          </span>
        </div>
        <div className="result result-accent">
          <span className="muted">Ambitious</span>
          <b>{money(results.ambitious)}</b>
          <span className="muted">strong retention and conversion</span>
        </div>
      </div>
    </div>
  );
}
