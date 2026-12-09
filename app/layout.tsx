import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "My Personal Health Coach", description: "Daily weight, meals, steps and hydration tracker." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
