
"use client"

import React, { ChangeEvent, useState } from "react";
import { Drawer, Radio, RadioGroup } from "@base-ui/react";
import styles from '@/app/index.module.css';
import { versusNoteData } from "@/src/data/VersusNoteData";

export default function VersusNoteDrawer({ addData }) {
  const id = React.useId();
  const [categoryValue, setCategoryValue] = useState("win");
  const [orderValue, setOrderValue] = useState("before");
  const [noteText, setNoteText] = useState<string>("");

  let noteId = 1;

  const changeText = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setNoteText(e.target.value)
  }

  const cancelModal = () => {
    setCategoryValue("win");
    setOrderValue("win");
    setNoteText("");
  };

  const saveModal = () => {
    noteId++

    console.log(categoryValue);
    console.log(orderValue);
    console.log(noteText);

    addData(noteId, categoryValue, orderValue, noteText)

    setNoteText("");


  };

  return (
    <div>
      <Drawer.Root swipeDirection="down">
        <Drawer.Trigger className={styles.Button}>投稿する</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop className={styles.Backdrop} />
          <Drawer.Viewport className={styles.Viewport}>
            <Drawer.Popup className={styles.Popup}>
              <Drawer.Content className={styles.Content}>
                <Drawer.Title className={styles.Title}>ノートに投稿</Drawer.Title>
                <RadioGroup aria-labelledby={id} value={categoryValue} onValueChange={setCategoryValue} className={styles.RadioGroup}>
                  <div className={styles.Caption} id={id}>
                    カテゴリ
                  </div>

                  <label className={styles.Item}>
                    <Radio.Root value="win" className={styles.Radio}>
                      <Radio.Indicator className={styles.Indicator} />
                    </Radio.Root>
                    勝ち筋
                  </label>

                  <label className={styles.Item}>
                    <Radio.Root value="plan" className={styles.Radio}>
                      <Radio.Indicator className={styles.Indicator} />
                    </Radio.Root>
                    ゲームプラン
                  </label>

                  <label className={styles.Item}>
                    <Radio.Root value="caution" className={styles.Radio}>
                      <Radio.Indicator className={styles.Indicator} />
                    </Radio.Root>
                    警戒する動き
                  </label>
                  <label className={styles.Item}>
                    <Radio.Root value="opponent" className={styles.Radio}>
                      <Radio.Indicator className={styles.Indicator} />
                    </Radio.Root>
                    相手目線での勝ち筋
                  </label>
                </RadioGroup>

                <RadioGroup aria-labelledby={id} value={orderValue} onValueChange={setOrderValue} className={styles.RadioGroup}>
                  <div className={styles.Caption} id={id}>
                    先攻・後攻
                  </div>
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

                  <label className={styles.Item}>
                    <Radio.Root value="common" className={styles.Radio}>
                      <Radio.Indicator className={styles.Indicator} />
                    </Radio.Root>
                    共通
                  </label>
                </RadioGroup>
                <Drawer.Description className={styles.Description}>

                  <textarea name="" id="" value={noteText} onChange={changeText} placeholder="ここにテキストが入ります"></textarea>
                </Drawer.Description>
                <div className={styles.Actions}>
                  <Drawer.Close className={styles.Button} onClick={cancelModal}>閉じる</Drawer.Close>
                  <Drawer.Close className={styles.Button} onClick={saveModal}>保存する</Drawer.Close>
                </div>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  )
}