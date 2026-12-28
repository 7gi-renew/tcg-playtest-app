"use client"

import React, { useState } from "react";
import VersusNoteDrawer from "./VersusNoteDrawer";
import { versusNoteData } from "@/src/data/VersusNoteData";
import RadioToggles from "@/src/components/RadioToggles";
import RadioToggleItem from "@/src/components/parts/RadioToggleItem";
import RadioChips from "@/src/components/RadioChips";
import RadioChipItem from "@/src/components/parts/RadioChipItem";
import NoteComments from "@/src/components/NoteComments";

export default function VersusNotes() {
  const id = React.useId();

  const [versusData, setVersusData] = useState(versusNoteData);
  const [orderValue, setOrderValue] = useState("all")
  const [categoryValue, setCategoryValue] = useState("win")

  const addVersusData = (dataId, category, order, note, user, date) => {
    setVersusData((prev) => [
      ...prev, { id: dataId, category: category, order: order, note: note, user: user, date: date }
    ])
  }

  const orderData = (orderValue === "all") ? versusData : versusData.filter((data) => data.order === orderValue)
  const filterData = orderData.filter((data) => data.category === categoryValue)
  const categoryLength = (value: string) => versusData.filter((data) => data.category === value).length;

  return (
    <>
      <div>
        <p>対面ノート</p>
        <VersusNoteDrawer addData={addVersusData} />
        <p>先後</p>
        <RadioToggles id={id} value={orderValue} onValueChange={setOrderValue} length={3}>
          <RadioToggleItem value="all" label="すべて" />
          <RadioToggleItem value="before" label="先攻" />
          <RadioToggleItem value="after" label="後攻" />
        </RadioToggles>
        <p>カテゴリ</p>
        <RadioChips id={id} value={categoryValue} onValueChange={setCategoryValue}>
          <RadioChipItem value="win" label="勝ち筋" hasLength lengthData={categoryLength} />
          <RadioChipItem value="plan" label="ゲームプラン" hasLength lengthData={categoryLength} />
          <RadioChipItem value="caution" label="警戒する動き" hasLength lengthData={categoryLength} />
          <RadioChipItem value="opponent" label="相手目線での勝ち筋" hasLength lengthData={categoryLength} />
        </RadioChips>


        <NoteComments array={filterData} hasOrder />

      </div>
    </>
  )
}