"use client"

import { useState } from "react";
import VersusNoteDrawer from "./VersusNoteDrawer";
import { versusNoteData } from "@/src/data/VersusNoteData";

export default function VersusNotes() {

  const [versusData, setVersusData] = useState(versusNoteData);

  const addVersusData = (dataId, category, order, note) => {
    setVersusData((prev) => [
      ...prev, { id: dataId, category: category, order: order, note: note }
    ])
  }

  return (
    <>
      <div>
        <p>対面ノート</p>
        <VersusNoteDrawer addData={addVersusData} />
        {versusData.map((data) => {
          return (
            <div key={data.id}>
              <p>カテゴリ：{data.category}</p>
              <p>先後：{data.order}</p>
              <p>記述：{data.note}</p>
            </div>
          )
        })}
      </div>
    </>
  )
}