import { Inter } from "next/font/google";
import "./globals.css";
import TransitionProvider from "@/components/transtionProvider";
import ReduxProvider from "@/redux/provider"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Shrouk Portfolio App",
  description: "The best animated protfolio page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images.png" />
      </head>
      <body className={inter.className}>
        <ReduxProvider>
          <TransitionProvider>{children}</TransitionProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
