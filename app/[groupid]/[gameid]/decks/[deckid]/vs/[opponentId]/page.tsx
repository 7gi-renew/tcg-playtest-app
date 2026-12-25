
import VersusItem from "@/src/features/section/VersusItem";
import { VersusParams } from "@/src/types/VersusParams";
import { Suspense } from "react";

export default function Page({ params }: VersusParams) {

  return (
    <>
      <Suspense>
        <VersusItem params={params} />
      </Suspense>
    </>

  );
}
