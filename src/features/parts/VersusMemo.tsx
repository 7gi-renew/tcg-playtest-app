"use client"

import { Radio, RadioGroup } from "@base-ui/react";
import styles from '@/app/index.module.css';
import React, { useState } from "react";
import { versusMemoData } from "@/src/data/VersusMemoData";

export default function VersusMemo() {
  const id = React.useId();

  const [noteResult, setNoteResult] = useState("win");

  const filteredVersusMemo = versusMemoData.filter((data) => data.result === noteResult).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())


  return (

    <>
      <p>一言メモ</p>
      <RadioGroup aria-labelledby={id} value={noteResult} onValueChange={setNoteResult} className={styles.RadioGroup}>
        <div className={styles.Caption} id={id}>
          勝敗
        </div>
        <label className={styles.Item}>
          <Radio.Root value="win" className={styles.Radio}>
            <Radio.Indicator className={styles.Indicator} />
          </Radio.Root>
          勝利時
        </label>
        <label className={styles.Item}>
          <Radio.Root value="lose" className={styles.Radio}>
            <Radio.Indicator className={styles.Indicator} />
          </Radio.Root>
          敗北時
        </label>
      </RadioGroup>
      <p>実際のノート</p>
      {filteredVersusMemo.map((memo) => {
        return (
          <div key={memo.id}>
            <p>記述：{memo.text}</p>
            <p>ユーザー：{memo.user}</p>
            <p>日付：{memo.date}</p>
            <p>先後：{memo.order}</p>
          </div>
        )
      })}
    </>
  )
}


