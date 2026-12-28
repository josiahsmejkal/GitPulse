import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "GitPulse — Developer activity badges", description: "Turn public GitHub activity into a dynamic developer badge." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
