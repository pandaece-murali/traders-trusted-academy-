import type { Metadata } from "next";
import OrientationClient from "./orientation-client";
import "./orientation.css";

export const metadata: Metadata = {
  title: "1:1 Option Hedging Orientation | Traders Trusted Academy",
  description:
    "Watch how our Rule-Based Tested Option Hedging System works, submit your details, and proceed to book your 1:1 call in just ₹299/-.",
};

export default function OrientationPage() {
  return <OrientationClient />;
}
