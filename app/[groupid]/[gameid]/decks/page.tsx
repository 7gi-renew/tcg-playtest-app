import { deckListsData } from '@/src/data/DeckListData';
import Link from 'next/link';
import { Suspense } from 'react';

export default function Page() {
  return (
    <>
      <p>これはデッキ一覧のページです</p>
      <Suspense>
        {deckListsData.map((deck) => {
          return (
            <div key={deck.id}>
              <Link href={`decks/${deck.id}/`}>
                <p>デッキID：{deck.id}</p>
                <p>デッキ名：{deck.name}</p>
              </Link>
            </div>
          )
        })
        }
      </Suspense>
    </>
  );
}
