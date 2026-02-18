import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Smart Bookmarks",
  description: "A simple bookmark manager with real-time updates",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster
  position="top-center"
  toastOptions={{
    style: {
      background: '#111',
      color: '#fff',
      border: '1px solid rgba(255,255,255,0.1)',
    },
  }}
/>

      </body>
    </html>
  );
}
