import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Café Kameme",
  description: "一杯のコーヒーで、特別なひとときを",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} antialiased bg-amber-50 text-stone-800`}>
        <header className="bg-stone-800 text-amber-50 sticky top-0 z-50 shadow-md">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <span className="text-xl font-bold tracking-widest">Café Kameme</span>
            <nav>
              <ul className="flex gap-6 text-sm font-medium">
                <li>
                  <Link href="/" className="hover:text-amber-300 transition-colors">トップ</Link>
                </li>
                <li>
                  <Link href="/menu" className="hover:text-amber-300 transition-colors">メニュー</Link>
                </li>
                <li>
                  <Link href="/kodawari" className="hover:text-amber-300 transition-colors">こだわり</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="bg-stone-800 text-amber-100 text-center py-6 text-sm">
          <p>&copy; {new Date().getFullYear()} Café Kameme. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
