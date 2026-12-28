"use client"

interface formData {
  id: number,
  body: string
}

import { ChangeEvent, useState } from "react"
import styles from '@/app/index.module.css';
import DrawerItem from "@/src/components/DrawerItem";

export default function DeckHowToUseComments() {
  const [formText, setFormText] = useState<string>("");
  const [formId, setFormId] = useState<number>(1);

  const [commentItem, setCommentItem] = useState<formData[]>([]);

  const changeForm = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setFormText(e.target.value)
  }

  const saveForm = () => {
    setFormId(formId + 1)

    setCommentItem([
      ...commentItem,
      { id: formId, body: formText }
    ])

    console.log(commentItem);

    setFormText("")
  }

  const cancelForm = () => {
    setFormText("")
  }



  return (
    <>
      <div>
        <p>このデッキの回し方</p>
        <DrawerItem title="回し方を投稿する" direction="down" onCancel={cancelForm} onSave={saveForm}  >
          <textarea value={formText} onChange={changeForm} name="" id=""></textarea>
        </DrawerItem>
        {/* <Drawer.Root swipeDirection="down">
          <Drawer.Trigger className={styles.Button}>投稿する</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Backdrop className={styles.Backdrop} />
            <Drawer.Viewport className={styles.Viewport}>
              <Drawer.Popup className={styles.Popup}>
                <Drawer.Content className={styles.Content}>
                  <Drawer.Title className={styles.Title}>回し方を投稿する</Drawer.Title>
                  <Drawer.Description className={styles.Description}>
                    <textarea value={formText} onChange={changeForm} name="" id=""></textarea>
                  </Drawer.Description>
                  <div className={styles.Actions}>
                    <Drawer.Close className={styles.Button} onClick={() => cancelForm()}>閉じる</Drawer.Close>
                    <Drawer.Close className={styles.Button} onClick={() => saveForm()}>保存する</Drawer.Close>
                  </div>
                </Drawer.Content>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root> */}
      </div>
      <div>
        {commentItem.map((item) => {
          return (
            <div key={item.id}>
              <p>投稿ID：{item.id}</p>
              <p>内容：{item.body}</p>
            </div>
          )
        })}
      </div>

    </>
  )
}