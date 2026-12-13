import Link from 'next/link';
import React from 'react'

interface Params {
  params: { id: string };
}

async function DeckItem({ params }: Params) {
  const { id } = await params;

  return (
    <>
      <p>デッキID：{id}</p>
      <Link href={`/decks/${id}/detail`}>デッキ詳細の詳細へのリンク</Link>
    </>
  )
}

export default DeckItem