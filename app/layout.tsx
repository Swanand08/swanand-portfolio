import "./style.css";
import "@/app/motion.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script defer src="/navigation.js" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||'dark'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
