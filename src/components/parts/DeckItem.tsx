import { DeckParams } from "@/src/types/DeckParams";


export default async function DeckItem({ params }: DeckParams) {
  const { id } = await params;

  return (
    <>
      <p>デッキID：{id}</p>
      <p></p>
    </>
  )
}
