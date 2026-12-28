// デッキ詳細ページの中身

import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";
import Link from "next/link";
import DeckListImage from "../block/DeckListImage";
import DeckHowToUseComments from "../block/DeckHowToUseComments";
import DeckOpponents from "../block/DeckOpponents";
import BackLink from "@/src/components/BackLink";


export default async function DeckItem({ params }: DeckParams) {
  const { deckId } = await params;

  const deckData = deckListsData.find((elem) => elem.id === Number(deckId));

  if (!deckData) {
    notFound();
  }


  return (
    <>
      <div>
        <BackLink href={`../decks`} label="一覧へ戻る" />
      </div>
      <div>
        <p className="mt-1 text-[28px] font-bold leading-[36px]">{deckData.name}</p>
      </div>
      <div>
        <p>デッキリスト</p>
        <DeckListImage />
        <DeckHowToUseComments />
        <DeckOpponents deckId={deckData.id} />
      </div>
      <div></div>
    </>
  )
}