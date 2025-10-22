const Color = (props) => {
  const cl = { Primary: "#205BF3", Secondary: "#478DF5" };
  const BR = { Hard: "none", Smooth: "5px", Circle: "10px" };
  return (
    <>
      <button
        style={{
          padding: "5px 2px",
          border: "none",
          backgroundColor: cl[props.color],
          borderRadius: BR[props.borderRadius],
        }}
      >
        button
      </button>
    </>
  );
};
export default Color;
