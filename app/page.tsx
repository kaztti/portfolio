import { TitleMenu } from "./TitleMenu";
import "./title.css";

export default function Home() {
  return (
    <main className="container title-page">
      <section className="sign-main">
        <h1 className="home-title">ようこそ！私のポートフォリオへ！！</h1>
        <p className="sign-subtext">
          かずってぃです。リアルでは建築を学んでいて、
          <br />
          趣味は Minecraft でプラグインを作ったりしています。
        </p>
      </section>

      <nav className="inventory title-menu" aria-label="メインメニュー">
        <h2 className="inventory-title">メニュー</h2>
        <TitleMenu />
      </nav>
    </main>
  );
}
