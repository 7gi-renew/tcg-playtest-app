import { deckListsData } from "@/src/data/DeckListData";
import { opponentCollection } from "@/src/data/OpponentData";
import { notFound } from "next/navigation";
import VersusNotes from "../block/VersusNotes";
import VersusMemo from "../block/VersusMemo";


export default async function VersusItem({ params }) {
  const { deckId, opponentId } = await params;

  console.log(opponentId)

  const deckData = deckListsData.find((elem) => elem.id === Number(deckId));
  const opponentData = opponentCollection.find((elem) => elem.id === String(opponentId));

  if (!(opponentData && deckData)) {
    notFound();
  }

  return (
    <>
      <div>
        <div>
          <p>自デッキID：{deckData.id}</p>
          <p>自デッキ名：{deckData.name}</p>
        </div>
        <div>
          <p>対面デッキ名：{opponentData.id}</p>
          <p>対面デッキ名：{opponentData.name}</p>
        </div>
        <VersusNotes />
        <VersusMemo />
      </div>
    </>
  )
}