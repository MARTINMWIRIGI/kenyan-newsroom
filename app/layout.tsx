import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "The Kenya Brief | News, Context & Insight", template: "%s | The Kenya Brief" },
  description: "Independent Kenyan news, useful context and clear reporting on the stories shaping our country.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
