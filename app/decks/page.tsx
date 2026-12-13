import { DeckListParams } from '@/src/types/DeckListParams';
import Link from 'next/link';
import { Suspense } from 'react';

const decKListsData: DeckListParams[] = [
  { id: 1, name: "赤単" },
  { id: 2, name: "青単" },
  { id: 3, name: "黒単" },
  { id: 4, name: "白単" },
]

export default function Page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>これはデッキ一覧のページです</p>
        <Suspense>
          {decKListsData.map((item) => {
            return (
              <div key={item.id}>
                <Link href={`decks/${item.id}/`}>
                  <p>デッキID：{item.id}</p>
                  <p>デッキ名：{item.name}</p>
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
