import { DeckParams } from "@/src/types/DeckParams";
import { deckListsData } from "@/src/data/DeckListData";
import { notFound } from "next/navigation";

export default async function DeckItem({ params }: DeckParams) {
  const { id } = await params;

  const deckData = deckListsData.find((elem) => elem.id === Number(id));

  if (!deckData) {
    notFound();
  }

  return (
    <>
      <p>デッキID：{id}</p>
      <p>デッキ名：{deckData.name}</p>
    </>
  )
}