"use client"

import MidHeading from "@/src/components/MidHeading";
import Image from "next/image"
import { ChangeEvent, useRef, useState } from "react"

export default function DeckListImage() {
  const [deckImage, setDeckImage] = useState("/sample.png")

  const fileUploadRef = useRef<HTMLInputElement | null>(null);

  const clickUploadFile = () => {
    fileUploadRef.current?.click();
  }

  const registerDeckImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) {
      return;
    }

    const fileObject = e.target.files[0];
    setDeckImage(window.URL.createObjectURL(fileObject));
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <MidHeading title="デッキリスト" />
        <button onClick={clickUploadFile} className="h-10 px-3.5 border border-border rounded-[20px] bg-white text-[13px] font-semibold text-ink cursor-pointer" >画像をアップロード</button>
      </div>
      <input type="file" accept="image/*" ref={fileUploadRef} onChange={registerDeckImage} className="hidden" />
      <Image src={deckImage} alt="デッキ画像" width={30} height={30} />

    </>
  )
}