import { opponentCollection } from "@/src/data/OpponentData"
import Link from "next/link"

export default function DeckOpponents({ deckId }) {

  return (
    <>
      <p>対面一覧</p>
      <div>
        {opponentCollection.map((item) => {
          return (
            <Link href={`${deckId}/vs/${item.id}`} key={item.id}>
              <p>デッキ名：{item.name}</p>
            </Link>
          )
        })}
      </div>
    </>
  )
}