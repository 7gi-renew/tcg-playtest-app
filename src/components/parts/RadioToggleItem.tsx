// トグルの一要素

import { Radio } from "@base-ui/react";

interface props {
  value: string,
  label: string,
}

export default function RadioToggleItem({ value, label }: props) {
  const checkedStyle = "has-data-checked:bg-white has-data-checked:text-ink has-data-checked:shadow-[0_1px_3px_rgba(20,20,30,0.14)]";
  const uncheckedStyle = "has-data-unchecked:bg-transparent has-data-unchecked:text-gray1"
  const focusVisibleStyle = "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";

  return (
    <label className={`flex items-center justify-center select-none h-11 border-0 rounded-[11px] text-[15px] font-bold cursor-pointer   ${checkedStyle} ${uncheckedStyle} ${focusVisibleStyle}`}>
      <Radio.Root value={value}>
        <Radio.Indicator />
      </Radio.Root>
      {label}
    </label>
  )
}

