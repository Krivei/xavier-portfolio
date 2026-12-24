import type { Metadata } from "next";
import { Geist, Geist_Mono, Shadows_Into_Light_Two } from "next/font/google";
import "@/app/globals.css";
import CustomCursor from "./_components/CustomCursor";

const shadowsIntoLight = Shadows_Into_Light_Two({
  variable: "--font-shadows-into-light-two",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Xavier Julian Theodosius",
  description: "Frontend Developer & UI/UX Designer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${geistSans.variable} ${geistMono.variable} ${shadowsIntoLight.variable}`}
    >
      <body className="bg-background text-foreground font-sans antialiased selection:bg-white selection:text-black">
        <CustomCursor />
        <div id="app-content">{children}</div>
      </body>
    </html>
  );
}
