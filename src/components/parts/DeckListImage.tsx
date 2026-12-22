"use client"

import Image from "next/image"
import { ChangeEvent, useState } from "react"

export default function DeckListImage() {
  const [deckImage, setDeckImage] = useState("/sample.png")

  const registerDeckImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) {
      return;
    }

    const fileObject = e.target.files[0];
    setDeckImage(window.URL.createObjectURL(fileObject));

  }

  return (
    <>
      <input type="file" accept="image/*" onChange={registerDeckImage} />
      <Image src={deckImage} alt="デッキ画像" width={500} height={500} />
    </>
  )
}