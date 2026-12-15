import { deckListsData } from '@/src/data/DeckListData';
import Link from 'next/link';
import { Suspense } from 'react';




export default function Page() {
  return (
    <>
      <p>これはデッキ一覧のページです</p>
      <Suspense>
        {deckListsData.map((item) => {
          return (
            <div key={item.deckid}>
              <Link href={`decks/${item.deckid}/`}>
                <p>デッキID：{item.deckid}</p>
                <p>デッキ名：{item.deckName}</p>
              </Link>
            </div>
          )
        })
        }
      </Suspense>
    </>
  );
}
