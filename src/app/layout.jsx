import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";
import { AudioProvider } from "../context/AudioContext";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

export const metadata = {
  title: "Aura - Futuristic Music App",
  description: "Experience the next generation of music streaming.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <AudioProvider>
          <ClientLayout>{children}</ClientLayout>
        </AudioProvider>
      </body>
    </html>
  );
}
