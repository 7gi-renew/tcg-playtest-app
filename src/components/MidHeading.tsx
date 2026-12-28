// ページの中間の見出しのUI

interface props {
  text: string;
}

export default function MidHeading({ text }: props) {

  return (
    <h2 className="m-0 text-[15px] leading-[22px] font-bold">{text}</h2>
  )
}
