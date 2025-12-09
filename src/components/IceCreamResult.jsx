import style from "./IceCreamResult.module.css";

export const IceCreamResult = ({ cupOrCone, flavour }) => {
  const class01 =
    "bg-white flex flex-col flex-center justify-center p-10 h-1/2 m-20";
  const preFlavourText = "גלידה בטעם ";
  return (
    <div className={class01}>
      <p>
        {" "}
        הגשה ב<b>{cupOrCone === "cone" ? "גביע" : "ספל"}</b>
      </p>
      <p></p>

      <p>
        {preFlavourText}
        <b>{flavour}</b>
      </p>
    </div>
  );
};
