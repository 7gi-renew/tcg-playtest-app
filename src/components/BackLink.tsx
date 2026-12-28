// 戻るボタンのUI

import { ChevronLeft } from "lucide-react";
import Link from "next/link";

interface props {
  label: string;
  href: string;
}

export default function BackLink({ label, href }: props) {

  return (
    <>
      <Link className="self-start flex items-center gap-0.5 min-h-11 -ml-1.5 pr-2 text-[15px] font-semibold text-ink-2 no-underline" href={href}>
        <ChevronLeft className="text-ink-2" />
        <p>{label}</p>
      </Link>
    </>
  )
}
