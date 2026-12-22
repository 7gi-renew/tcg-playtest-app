"use client"

import { Drawer } from "@base-ui/react";
import { SegmentedControl } from "@radix-ui/themes";
import { RadioGroup, Dialog } from "radix-ui";
import { ChangeEvent, useState } from "react";
import styles from '../../../../index.module.css';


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
    setMemo("");
    setPostMemo("");
  }

  const sendStatus = () => {
    console.log(modalOrderLabel[playOrder])
    console.log(modalResultLabel[result])
    console.log(`一言メモ:${postMemo}`)
  };

  return (
    <div>
      {/* 先攻後攻の入力欄 */}
      <SegmentedControl.Root value={playOrder} onValueChange={setPlayOrder} size="2">
        <SegmentedControl.Item value="before">先攻</SegmentedControl.Item>
        <SegmentedControl.Item value="after">後攻</SegmentedControl.Item>
      </SegmentedControl.Root>
      {/* 試合結果の入力欄 */}
      <form>
        <RadioGroup.Root
          className="RadioGroupRoot"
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
      </form>
      <Drawer.Root swipeDirection="right">
        <Drawer.Trigger className={styles.Button}>Open drawer</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop onClick={clearMemo} className={styles.Backdrop} />
          <Drawer.Viewport className={styles.Viewport}>
            <Drawer.Popup className={styles.Popup}>
              <Drawer.Content className={styles.Content}>
                <Drawer.Title className={styles.Title}>一言メモ</Drawer.Title>
                <Drawer.Description className={styles.Description}>
                  {`攻撃順：${modalOrderLabel[playOrder]}`}、
                  {`試合結果：${modalResultLabel[result]}`}
                </Drawer.Description>
                <fieldset className="Fieldset">
                  <input value={memo} onChange={changeMemo} className="Input" id="name" />
                </fieldset>
                <div
                  style={{ display: "flex", marginTop: 25, justifyContent: "flex-end" }}
                >
                  <Drawer.Close onClick={() => getMemo()}>
                    保存
                  </Drawer.Close>
                </div>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 送信ボタン */}
      <button onClick={() => sendStatus()} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        送信
      </button>
    </div>
  )
}
