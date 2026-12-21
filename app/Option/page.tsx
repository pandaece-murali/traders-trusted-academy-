import type { Metadata } from "next";
import OptinClient from "./optin-client";
import "./optin.css";

export const metadata: Metadata = {
  title: "Option Selling & Hedging Program | Traders Trusted Academy",
  description:
    "Learn defined-risk option selling, portfolio hedging, probability, and position sizing with a structured, risk-first approach for working professionals.",
};

export default function OptinPage() {
  return <OptinClient />;
}
