import { Suspense } from "react";

interface Params {
  params: { id: string };
}

async function DeckID({ params }: Params) {
  const { id } = await params;

  return (
    <>
      <p>デッキID：{id}</p>
    </>
  )
}

export default function Page({ params }: Params) {

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p>これはデッキ詳細のページです</p>
        <Suspense>
          <DeckID params={params} />
        </Suspense>
      </main>
    </div>
  );
}
