import MidHeading from "@/src/components/MidHeading"
import { opponentCollection } from "@/src/data/OpponentData"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export default function DeckOpponents({ array, deckId }) {

  return (
    <>
      <div>
        <MidHeading title="対面一覧" />
        <div className="bg-white rounded-[20px] pr-3.5 pl-4 flex flex-col">
          {array.map((item) => {
            return (
              <Link href={`${deckId}/vs/${item.id}`} key={item.id} className="h-15 flex items-center gap-2.5 no-underline text-ink">
                <div>
                  <p className="text-[15px] font-semibold">vs {item.name}</p>
                </div>
                <ChevronRight stroke="#6E6E78" width={16} height={16} />
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}