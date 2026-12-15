import { deckListsData } from '@/src/data/DeckListData';
import Link from 'next/link';
import { Suspense } from 'react';




export default function Page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>これはデッキ一覧のページです</p>
        <Suspense>
          {deckListsData.map((item) => {
            return (
              <div key={item.deckID}>
                <Link href={`decks/${item.deckID}/`}>
                  <p>デッキID：{item.deckID}</p>
                  <p>デッキ名：{item.deckName}</p>
                </Link>
              </div>
            )
          })
          }
        </Suspense>
      </main>
    </div>
  );
}
