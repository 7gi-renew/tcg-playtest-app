// 一言メモのUI

import { cdate } from "cdate";
import Link from "next/link";

export default function MemoComments({ array, hasOrder = false }) {
  const cdateJST = cdate().tz("Asia/Tokyo").cdateFn();

  const notFirstTypeStyle = "[&:not(:first-of-type)]:border-t [&:not(:first-of-type)]:border-t-divider";

  const modalOrderLabel: Record<string, string> = {
    "common": "共通",
    "before": "先攻",
    "after": "後攻",
  }

  const moreArrayLength = 2;

  return (
    <div className="bg-white rounded-[20px] pr-3 pl-4 flex flex-col">
      {array.map((data) => {
        return (
          <>
            <div key={data.id} className={`min-h-16 py-2.5 flex items-center gap-3.5  ${notFirstTypeStyle}`}>
              <div className="flex-auto min-w-0 flex flex-col gap-0.75">
                <p className="text-[14px] font-medium">{data.text}</p>
                <div className="flex items-center gap-1.5 text-[12px] text-ink-4 tabular-nums">
                  <p className="text-[12px] text-ink-4 tabular-nums">{data.user}</p>
                  <span className="text-[12px] text-ink-4 tabular-nums" aria-hidden="true">・</span>
                  <p className="text-[12px] text-ink-4 tabular-nums">{cdateJST(data.date).format("MM/DD")}</p>
                  {hasOrder ? <p className="text-[11px] font-semibold text-ink-2 border border-border rounded-[6px] py-px px-1.5">{modalOrderLabel[data.order]}</p> : ""}
                </div>
              </div>
            </div>
          </>
        )
      })}
      {array.length >= moreArrayLength ?

        <>
          <Link className="h-12 border-t border-t-divider flex items-center justify-between pr-0.5 text-[14px] font-semibold text-ink-2 no-underline" href={`/`}>すべて見る（{array.length}件）</Link>
        </>

        : ""}

    </div>
  )
}

