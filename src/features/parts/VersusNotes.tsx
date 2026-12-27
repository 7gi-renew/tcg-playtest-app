"use client"

import React, { useState } from "react";
import VersusNoteDrawer from "./VersusNoteDrawer";
import { versusNoteData } from "@/src/data/VersusNoteData";
import { Radio, RadioGroup } from "@base-ui/react";
import styles from '@/app/index.module.css';
import RadioToggles from "@/src/components/RadioToggles";
import RadioToggleItem from "@/src/components/parts/RadioToggleItem";
import RadioChips from "@/src/components/RadioChips";
import RadioChipItem from "@/src/components/parts/RadioChipItem";

export default function VersusNotes() {
  const id = React.useId();

  const [versusData, setVersusData] = useState(versusNoteData);
  const [orderValue, setOrderValue] = useState("all")
  const [categoryValue, setCategoryValue] = useState("win")

  const addVersusData = (dataId, category, order, note) => {
    setVersusData((prev) => [
      ...prev, { id: dataId, category: category, order: order, note: note }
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
        <RadioToggles id={id} value={orderValue} onValueChange={setOrderValue} >
          <RadioToggleItem value="all" label="すべて" />
          <RadioToggleItem value="before" label="先攻" />
          <RadioToggleItem value="after" label="後攻" />
        </RadioToggles>
        <p>カテゴリ</p>
        <RadioChips id={id} value={categoryValue} onValueChange={setCategoryValue}>
          <RadioChipItem value="win" label="勝ち筋" hasLength lengthData={categoryLength} />
          <RadioChipItem value="plan" label="ゲームプラン" hasLength lengthData={categoryLength} />
          <RadioChipItem value="caution" label="警戒する動き" hasLength lengthData={categoryLength} />
        </RadioChips>

        <RadioGroup aria-labelledby={id} value={categoryValue} onValueChange={setCategoryValue} className={styles.RadioGroup}>
          <label className={styles.Item}>
            <Radio.Root value="win" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            勝ち筋
            <p>投稿数：{categoryLength("win")}</p>
          </label>
          <label className={styles.Item}>
            <Radio.Root value="plan" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            ゲームプラン
            <p>投稿数：{categoryLength("plan")}</p>
          </label>
          <label className={styles.Item}>
            <Radio.Root value="caution" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            警戒する動き
            <p>投稿数：{categoryLength("caution")}</p>
          </label>
          <label className={styles.Item}>
            <Radio.Root value="opponent" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            相手目線での勝ち筋
            <p>投稿数：{categoryLength("opponent")}</p>
          </label>
        </RadioGroup>

        {filterData.map((data) => {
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