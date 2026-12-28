// 対面ノートのUI

import { cdate } from "cdate";
import Image from "next/image"

export default function NoteComments({ array, hasOrder = false }) {
  const cdateJST = cdate().tz("Asia/Tokyo").cdateFn();

  const notFirstTypeStyle = "[&:not(:first-of-type)]:border-t [&:not(:first-of-type)]:border-t-divider";

  const modalOrderLabel: Record<string, string> = {
    "common": "共通",
    "before": "先攻",
    "after": "後攻",
  }

  return (
    <div className="bg-white rounded-[20px] px-4 flex flex-col">
      {array.map((data) => {
        return (
          <>
            <div key={data.id} className={`py-3.5 flex flex-col gap-2 ${notFirstTypeStyle}`}>
              <div className="flex items-center gap-2">
                <Image src="/profile.png" width={30} height={30} alt="" />
                <p className="text-[13px] font-bold">{data.user}</p>
                <p className="text-[12px] text-ink-4 tabular-nums">{cdateJST(data.date).format("MM/DD")}</p>
                {hasOrder ? <p className="text-[11px] font-semibold text-ink-2 border border-border rounded-[6px] py-px px-1.5">{modalOrderLabel[data.order]}</p> : ""}
              </div>
              <p className="m-0 text-[14px] leading-[22px]">{data.note}</p>
            </div>

          </>
        )
      })}

    </div>
  )
}

