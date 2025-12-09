export const AppButton = ({ ...props }) => {
  return (
    <button
      className={`bg-white p-2  rounded  hover:bg-blue-400  `}
      {...props}
    ></button>
  );
};
