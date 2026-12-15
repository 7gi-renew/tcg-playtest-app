import Link from 'next/link';

export default function Page() {
  return (
    <>
      <p>テキスト</p>
      <Link href="/groups/games/decks">デッキページへのリンク</Link>
    </>
  );
}