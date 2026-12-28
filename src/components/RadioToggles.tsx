
// トグルを囲む部分のコンポーネント

import { RadioGroup } from "@base-ui/react";
import { ReactNode } from "react";

const gridLength = {
  2: "grid-cols-2",
  3: "grid-cols-3",
}

interface props {
  id: string,
  value: string,
  onValueChange: React.Dispatch<React.SetStateAction<string>>,
  children: ReactNode,
  length: keyof typeof gridLength,
}

export default function RadioToggles({ id, value, onValueChange, children, length }: props) {

  return (
    <RadioGroup aria-labelledby={id} value={value} onValueChange={onValueChange} className={`grid ${gridLength[length]} gap-1 p-1 rounded-[14px] bg-fill`}>
      {children}
    </RadioGroup>

  )
}



