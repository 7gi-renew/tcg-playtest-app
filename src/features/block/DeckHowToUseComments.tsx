"use client"

interface formData {
  id: number,
  body: string
}

import { ChangeEvent, useState } from "react"
import DrawerItem from "@/src/components/DrawerItem";
import NoteComments from "@/src/components/NoteComments";
import MidHeading from "@/src/components/MidHeading";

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
        <MidHeading title="このデッキの回し方" />
        <DrawerItem title="回し方を投稿する" onCancel={cancelForm} onSave={saveForm}  >
          <textarea value={formText} onChange={changeForm} name="" id="howto-use-post" className="block w-full placeholder:text-ink-4 focus:outline-2 focus:outline-ink focus:outline-offset-1 mt-3.5 h-[168px] resize-none border border-border rounded-[14px] bg-input py-3 px-3.5 text-[15px] leading-[1.6] text-ink"></textarea>
        </DrawerItem>
      </div>
      <NoteComments array={commentItem} />
    </>
  )
}