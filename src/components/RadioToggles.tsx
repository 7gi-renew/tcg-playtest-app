
import { RadioGroup } from "@base-ui/react";
import { ReactNode } from "react";

interface props {
  id: string,
  value: string,
  onValueChange: React.Dispatch<React.SetStateAction<string>>,
  children: ReactNode
}

export default function RadioToggles({ id, value, onValueChange, children }: props) {

  return (
    <RadioGroup aria-labelledby={id} value={value} onValueChange={onValueChange} className="grid grid-cols-2 gap-1 p-1 rounded-[14px] bg-fill">
      {children}
    </RadioGroup>

  )
}



