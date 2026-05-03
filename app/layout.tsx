import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blind Developer Workflow — IDE Accessibility Optimizer",
  description: "Automatically configures development environments for optimal screen reader compatibility. Built for vision-impaired developers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0b2a8658-b76d-4f96-9c96-59db7377f8ea"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
