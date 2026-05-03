import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AccessPath — Career Transition Planning for Developers Going Blind",
  description:
    "Personalized roadmap for developers transitioning to accessibility-focused tools and workflows. Built for developers with vision loss, accessibility consultants, and HR departments."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="901f56e8-dd07-4564-bafd-17919a9e840a"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
