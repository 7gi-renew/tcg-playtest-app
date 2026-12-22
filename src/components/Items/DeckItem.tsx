import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";
import Link from "next/link";
import DeckListImage from "../parts/DeckListImage";
import DeckHowToUseComments from "../parts/DeckHowToUseComments";

export default async function DeckItem({ params }: DeckParams) {
  const { deckid } = await params;

  const deckData = deckListsData.find((elem) => elem.deckid === Number(deckid));

  if (!deckData) {
    notFound();
  }


  return (
    <>
      <div>
        <Link href={`../decks`}>一覧へ戻る</Link>
      </div>
      <div>
        <p>デッキID：{deckid}</p>
        <p>デッキ名：{deckData.deckName}</p>
      </div>
      <div>
        <p>デッキリスト</p>
        <DeckListImage />
        <DeckHowToUseComments />
      </div>
      <div></div>
    </>
  )
}