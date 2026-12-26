import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Options Education | Traders Trusted Academy",
  description:
    "Learn options with a structured, risk-first approach to hedging, probability, position sizing and risk management.",
  icons: {
    icon: "/traders-trusted-logo.png",
    shortcut: "/traders-trusted-logo.png",
    apple: "/traders-trusted-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
