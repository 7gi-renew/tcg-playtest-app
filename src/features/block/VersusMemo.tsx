"use client"

import { RadioGroup } from "@base-ui/react";
import styles from '@/app/index.module.css';
import React, { useState } from "react";
import { versusMemoData } from "@/src/data/VersusMemoData";
import RadioToggles from "@/src/components/RadioToggles";
import RadioToggleItem from "@/src/components/parts/RadioToggleItem";
import MidHeading from "@/src/components/MidHeading";
import MemoComments from "@/src/components/MemoComments";
export default function VersusMemo() {
  const id = React.useId();

  const [noteResult, setNoteResult] = useState("win");

  const filteredVersusMemo = versusMemoData.filter((data) => data.result === noteResult).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (

    <>
      <MidHeading title="カテゴリ" />

      <RadioToggles id={id} value={noteResult} onValueChange={setNoteResult} length={2}>
        <RadioToggleItem value="win" label="勝利時" />
        <RadioToggleItem value="loss" label="敗北時" />
      </RadioToggles>
      <RadioGroup aria-labelledby={id} value={noteResult} onValueChange={setNoteResult} className={styles.RadioGroup}>
        <div className={styles.Caption} id={id}>
          勝敗
        </div>
      </RadioGroup>
      <p>実際のノート</p>
      <MemoComments array={filteredVersusMemo} hasOrder />
    </>
  )
}


