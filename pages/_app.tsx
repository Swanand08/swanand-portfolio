import type { AppProps } from "next/app";
import "@/app/style.css";
import "@/app/motion.css";
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
