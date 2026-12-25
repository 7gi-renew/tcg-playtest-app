import DeckItem from "@/src/features/section/DeckItem";
import { DeckParams } from "@/src/types/DeckParams";
import { Suspense } from "react";

export default function Page({ params }: DeckParams) {

  return (
    <>
      <Suspense>
        <DeckItem params={params} />
      </Suspense>
    </>

  );
}
