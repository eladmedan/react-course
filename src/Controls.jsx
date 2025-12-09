import { useState } from "react";
import { AppButton } from "./components/button/AppButton";
import { ServingType } from "./models/ServingType";

export function Controls({ setCupOrCone, setFlavour }) {
  return (
    <div>
      <div
        className={"bg-pink-300 flex flex-row p-2 gap-6 w-full justify-center"}
      >
        <AppButton onClick={() => setCupOrCone(ServingType.cup)}>ספל</AppButton>
        <AppButton onClick={() => setCupOrCone(ServingType.cone)}>
          גביע
        </AppButton>
      </div>
      <div
        className={"bg-pink-300 flex flex-row p-2 gap-6 w-full justify-center"}
      >
        <AppButton onClick={() => setFlavour("שוקולד")}>שוקולד</AppButton>
        <AppButton onClick={() => setFlavour("וניל")}>וניל</AppButton>
        <AppButton onClick={() => setFlavour("תות")}>תות</AppButton>
      </div>
    </div>
  );
}
