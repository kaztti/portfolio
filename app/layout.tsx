import type { Metadata } from "next";
import { DotGothic16, Press_Start_2P } from "next/font/google";
import { GameShell } from "./_game/GameShell";
import "./globals.css";
import "./game.css";

const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

const dotFont = DotGothic16({
  weight: "400",
  preload: false,
  variable: "--font-dot",
});

export const metadata: Metadata = {
  title: "Kazutti Portfolio",
  description: "Kazutti（かずっち）のポートフォリオ。Minecraft のプラグイン開発、実績、作品をまとめています。",
};

type RootLayoutProps = Readonly<{ children: React.ReactNode }>;

const builtAt = new Date();

const formatDate = (date: Date) =>
  date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).replaceAll("/", ".");

const loadingScreenScript = `try{if(sessionStorage.getItem("kazutti-loaded"))document.documentElement.classList.add("skip-loading");sessionStorage.setItem("kazutti-loaded","1")}catch(e){}`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loadingScreenScript }} />
      </head>
      <body className={`${pixelFont.variable} ${dotFont.variable}`}>
        <div className="loading-screen" aria-hidden="true">
          <p className="loading-title">ワールドを読み込み中</p>
          <p className="loading-subtitle">地形を生成しています…</p>
          <div className="loading-bar">
            <div className="loading-fill" />
          </div>
        </div>

        <div className="page-content">{children}</div>
        <footer className="site-footer">
          <p>© {builtAt.getFullYear()} Kazutti</p>
          <p className="site-footer-updated">
            最終更新 <time dateTime={builtAt.toISOString()}>{formatDate(builtAt)}</time>
          </p>
          <p className="site-footer-hint">
            <kbd>F3</kbd> デバッグ <kbd>L</kbd> 進捗 <kbd>Esc</kbd> メニュー
          </p>
        </footer>
        <GameShell />
      </body>
    </html>
  );
}
