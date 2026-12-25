import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";
import Link from "next/link";
import DeckListImage from "../parts/DeckListImage";
import DeckHowToUseComments from "../parts/DeckHowToUseComments";
import DeckOpponents from "../parts/DeckOpponents";

export default async function DeckItem({ params }: DeckParams) {
  const { deckId } = await params;

  const deckData = deckListsData.find((elem) => elem.id === Number(deckId));

  if (!deckData) {
    notFound();
  }


  return (
    <>
      <div>
        <Link href={`../decks`}>一覧へ戻る</Link>
      </div>
      <div>
        <p>デッキID：{deckData.id}</p>
        <p>デッキ名：{deckData.name}</p>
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