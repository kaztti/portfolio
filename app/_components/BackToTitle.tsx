import Link from "next/link";

export function BackToTitle({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`mc-button compact-button ${className}`.trim()}>
      タイトルに戻る
    </Link>
  );
}
