import { useState } from "react";
import { AppHeader } from "./AppHeader";
import { IceCreamResult } from "./components/IceCreamResult";
import { AppButton } from "./components/button/AppButton";
import { AppLayout } from "./layouts/AppLayout";
import { ServingType } from "./models/ServingType";
import { Controls } from "./Controls";

export function App() {
  const [cupOrCone, setCupOrCone] = useState(ServingType.cone);

  const [flavour, setFlavour] = useState("שוקולד");

  return (
    <div
      className={
        "bg-amber-300 h-screen w-screen text-black text-center flex flex-col align-center"
      }
    >
      <AppHeader></AppHeader>
      <IceCreamResult cupOrCone={cupOrCone} flavour={flavour}></IceCreamResult>
      <Controls setCupOrCone={setCupOrCone} setFlavour={setFlavour}/>
      {/* <div className="flex flex-col  items-center">
        <div
          className={
            "bg-pink-300 flex flex-col p-2 gap-6 w-auto justify-center items-center"
          }
        >
          <div className="flex flex-row gap-2">
            <AppButton onClick={() => setCupOrCone(ServingType.cup)}>
              ספל
            </AppButton>
            <AppButton onClick={() => setCupOrCone(ServingType.cone)}>
              גביע
            </AppButton>
          </div> */}

          {/* <div
          className={
            "bg-pink-300 flex flex-row p-2 gap-6 w-full justify-center"
          }
        > */}
          <div className="flex flex-row gap-2">
            <AppButton onClick={() => setFlavour("שוקולד")}>שוקולד</AppButton>
            <AppButton onClick={() => setFlavour("וניל")}>וניל</AppButton>
            <AppButton onClick={() => setFlavour("תות")}>תות</AppButton>
          </div>
        </div>
      </div>
      {/* </Controls> */}
    </div>
  );
}
