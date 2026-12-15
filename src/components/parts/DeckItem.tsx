import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";

export default async function DeckItem({ params }: DeckParams) {
  const { deckid } = await params;

  console.log({ deckid })

  const deckData = deckListsData.find((elem) => elem.deckid === Number(deckid));

  console.log(deckListsData)

  if (!deckData) {
    return;
  }

  return (
    <>
      <p>デッキID：{deckid}</p>
      <p>デッキ名：{deckData.deckName}</p>
    </>
  )
}