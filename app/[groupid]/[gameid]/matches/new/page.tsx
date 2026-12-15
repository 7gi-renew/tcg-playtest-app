"use client"

import { SegmentedControl } from "@radix-ui/themes";
import { RadioGroup } from "radix-ui";
import { useState } from "react";

export default function Page() {
  const [playOrder, setPlayOrder] = useState<string>("before");
  const [result, setResult] = useState<string>("win");
  const sendStatus = () => {
    console.log(`攻撃順：${playOrder}`)
    console.log(`試合結果：${result}`)
  };

  return (
    <div>
      <SegmentedControl.Root value={playOrder} onValueChange={setPlayOrder} defaultValue="before" size="2">
        <SegmentedControl.Item value="before">先攻</SegmentedControl.Item>
        <SegmentedControl.Item value="after">後攻</SegmentedControl.Item>
      </SegmentedControl.Root>
      <RadioGroup.Root
        className="RadioGroupRoot"
        defaultValue="win"
        aria-label="View density"
        value={result}
        onValueChange={setResult}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem" value="win" id="r1">
            <RadioGroup.Indicator className="RadioGroupIndicator" />
          </RadioGroup.Item>
          <label className="Label" htmlFor="r1">
            勝利
          </label>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem" value="single-lose" id="r2">
            <RadioGroup.Indicator className="RadioGroupIndicator" />
          </RadioGroup.Item>
          <label className="Label" htmlFor="r2">
            敗北
          </label>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem" value="double-lose" id="r3">
            <RadioGroup.Indicator className="RadioGroupIndicator" />
          </RadioGroup.Item>
          <label className="Label" htmlFor="r3">
            両者敗北
          </label>
        </div>
      </RadioGroup.Root>
      <button onClick={() => sendStatus()} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        送信
      </button>
    </div>
  )
}
