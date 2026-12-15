import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";

export default async function DeckItem({ params }: DeckParams) {
  const { deckID } = await params;

  const deckData = deckListsData.find((elem) => elem.deckID === Number(deckID));

  if (!deckData) {
    notFound();
  }

  return (
    <>
      <p>デッキID：{deckID}</p>
      <p>デッキ名：{deckData.deckName}</p>
    </>
  )
}