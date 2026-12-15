"use client"

import { SegmentedControl } from "@radix-ui/themes";
import { RadioGroup, Dialog } from "radix-ui";
import { ChangeEvent, useState } from "react";


export default function Page() {
  const [playOrder, setPlayOrder] = useState<string>("before");
  const [result, setResult] = useState<string>("win");
  const [memo, setMemo] = useState<string>("");
  const [postMemo, setPostMemo] = useState<string>("");

  const modalOrderLabel: Record<string, string> = {
    "before": "先攻",
    "after": "後攻",
  }

  const modalResultLabel: Record<string, string> = {
    "win": "勝ち",
    "single-lose": "負け",
    "double-lose": "両者敗北",
  }

  const changeMemo = (e: ChangeEvent<HTMLInputElement>) => {
    setMemo(e.target.value);
  }

  const getMemo = () => {
    setPostMemo(memo)
  };

  const clearMemo = () => {
    setMemo("")
  }

  const sendStatus = () => {
    console.log(modalOrderLabel[playOrder])
    console.log(modalResultLabel[result])
    console.log(`一言メモ:${postMemo}`)
  };

  <input type="text" />

  return (
    <div>
      {/* 先攻後攻の入力欄 */}
      <SegmentedControl.Root value={playOrder} onValueChange={setPlayOrder} defaultValue="before" size="2">
        <SegmentedControl.Item value="before">先攻</SegmentedControl.Item>
        <SegmentedControl.Item value="after">後攻</SegmentedControl.Item>
      </SegmentedControl.Root>
      {/* 試合結果の入力欄 */}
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
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button className="Button violet">Edit profile</button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay onClick={clearMemo} className="DialogOverlay" />
          <Dialog.Content className="DialogContent">
            <Dialog.Title className="DialogTitle">一言メモ</Dialog.Title>
            <Dialog.Description className="DialogDescription">
              {`攻撃順：${modalOrderLabel[playOrder]}`}、
              {`試合結果：${modalResultLabel[result]}`}
            </Dialog.Description>
            <fieldset className="Fieldset">
              <input value={memo} onChange={changeMemo} className="Input" id="name" />
            </fieldset>
            <div
              style={{ display: "flex", marginTop: 25, justifyContent: "flex-end" }}
            >
              <Dialog.Close onClick={() => getMemo()} asChild>
                <button className="Button green">保存</button>
              </Dialog.Close>
            </div>
            <Dialog.Close asChild>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      {/* 送信ボタン */}
      <button onClick={() => sendStatus()} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        送信
      </button>
    </div>
  )
}
