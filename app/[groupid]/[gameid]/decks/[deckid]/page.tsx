import DeckItem from "@/src/components/parts/DeckItem";
import { DeckParams } from "@/src/types/DeckParams";
import { Suspense } from "react";

export default function Page({ params }: DeckParams) {

  return (
    <>
      <p>これはデッキ詳細のページです</p>
      <Suspense>
        <DeckItem params={params} />
      </Suspense>
    </>

  );
}
