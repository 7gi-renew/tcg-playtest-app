"use client"

import React, { useState } from "react";
import VersusNoteDrawer from "./VersusNoteDrawer";
import { versusNoteData } from "@/src/data/VersusNoteData";
import { Radio, RadioGroup } from "@base-ui/react";
import styles from '@/app/index.module.css';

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
        <RadioGroup aria-labelledby={id} value={orderValue} onValueChange={setOrderValue} className={styles.RadioGroup}>
          <label className={styles.Item}>
            <Radio.Root value="all" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            すべて
          </label>
          <label className={styles.Item}>
            <Radio.Root value="before" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            先攻
          </label>
          <label className={styles.Item}>
            <Radio.Root value="after" className={styles.Radio}>
              <Radio.Indicator className={styles.Indicator} />
            </Radio.Root>
            後攻
          </label>
        </RadioGroup>
        <p>カテゴリ</p>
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