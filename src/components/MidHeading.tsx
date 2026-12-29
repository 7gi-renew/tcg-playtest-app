// ページの中間の見出しのUI

interface props {
  title: string;
}

export default function MidHeading({ title }: props) {

  return (
    <h2 className="m-0 text-[15px] leading-[22px] font-bold">{title}</h2>
  )
}
