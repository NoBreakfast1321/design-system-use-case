import { Inter } from "next/font/google";
import "./javascript/entrypoints/application.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="catalyst-app">{children}</body>
    </html>
  );
}
