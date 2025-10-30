import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Album Automation UI",
  description: "Web adaptation of the ScriptUI panel for album automation workflows."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
