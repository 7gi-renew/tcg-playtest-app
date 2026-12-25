"use client"

import { Drawer, Radio, RadioGroup, Toggle, ToggleGroup } from "@base-ui/react";
import React, { ChangeEvent, useState } from "react";
import styles from '../../../../index.module.css';


export default function Page() {
  const id = React.useId();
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

  const changePlayOrder = (e) => {
    if (e.length > 0) setPlayOrder(e[0]);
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

    setMemo("");
    setPostMemo("");
  };

  return (
    <div>
      <ToggleGroup aria-label="Text alignment" value={[playOrder]} onValueChange={changePlayOrder} className={styles.Panel}>
        <Toggle aria-label="先攻" value="before" className={styles.Button}>
          先攻
        </Toggle>
        <Toggle aria-label="後攻" value="after" className={styles.Button}>
          後攻
        </Toggle>
      </ToggleGroup>
      {/* 試合結果の入力欄 */}

      <RadioGroup aria-labelledby={id} value={result} onValueChange={setResult} className={styles.RadioGroup}>
        <div className={styles.Caption} id={id}>
          先攻・後攻
        </div>
        <label className={styles.Item}>
          <Radio.Root value="win" className={styles.Radio}>
            <Radio.Indicator className={styles.Indicator} />
          </Radio.Root>
          勝利
        </label>

        <label className={styles.Item}>
          <Radio.Root value="single-lose" className={styles.Radio}>
            <Radio.Indicator className={styles.Indicator} />
          </Radio.Root>
          敗北
        </label>

        <label className={styles.Item}>
          <Radio.Root value="double-lose" className={styles.Radio}>
            <Radio.Indicator className={styles.Indicator} />
          </Radio.Root>
          両者敗北
        </label>
      </RadioGroup>
      <Drawer.Root swipeDirection="right">
        <Drawer.Trigger className={styles.Button}>Open drawer</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop className={styles.Backdrop} />
          <Drawer.Viewport onClick={clearMemo} className={styles.Viewport}>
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
