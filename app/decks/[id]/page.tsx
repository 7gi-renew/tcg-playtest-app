
import DeckItem from "@/src/components/parts/DeckItem";
import { DeckParams } from "@/src/types/DeckParams";
import { Suspense } from "react";

export default function Page({ params }: DeckParams) {

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>これはデッキ詳細のページです</p>
        <Suspense>
          <DeckItem params={params} />
        </Suspense>

      </main>
    </div >
  );
}
