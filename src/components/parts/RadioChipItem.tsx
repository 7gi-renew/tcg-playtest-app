// ラジオボタンの一要素

import { Radio } from "@base-ui/react";

interface props {
  value: string,
  label: string,
  hasLength?: boolean,
  lengthData?: (value: string) => number,
}

export default function RadioChipItem({ value, label, hasLength = false, lengthData }: props) {
  const checkedStyle = "has-data-checked:bg-accent-color has-data-checked:text-white has-data-checked:border-accent-color"
  const uncheckedStyle = "has-data-unchecked:bg-white has-data-unchecked:text-text-color has-data-unchecked:border-border"

  return (
    <label className={`flex items-center justify-center h-10 px-3.5 border rounded-full text-[13px] font-semibold cursor-pointer cursor-pointer ${checkedStyle} ${uncheckedStyle}`}>
      <Radio.Root value={value}>
        <Radio.Indicator />
      </Radio.Root>
      {label}
      {hasLength ? lengthData!(`${value}`) : ""}
    </label>
  )
}