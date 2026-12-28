
// ラジオボタンを囲む部分のコンポーネント

import { RadioGroup } from "@base-ui/react";
import { ReactNode } from "react";

interface props {
  id: string,
  value: string,
  onValueChange: React.Dispatch<React.SetStateAction<string>>,
  children: ReactNode
}

export default function RadioChips({ id, value, onValueChange, children }: props) {

  return (
    <RadioGroup aria-labelledby={id} value={value} onValueChange={onValueChange} className="flex flex-wrap gap-2">
      {children}
    </RadioGroup>

  )
}



