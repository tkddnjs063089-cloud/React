const SocialLogin = (props) => {
  const bg = {
    Facebook: "#1877f2",
    Apple: "#000000",
    Dribbble: "#EA4C89",
    Twitch: "#9146FF",
  };

  return (
    <button
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px", // 아이콘과 글자 사이 여백
        border: "none",
        padding: "10px 16px",
        backgroundColor: bg[props.bg],
        color: "#fff",
        borderRadius: "5px",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      <i className={`ri-${props.bg.toLowerCase()}-fill`}></i>
      Login via {props.bg}
    </button>
  );
};

export default SocialLogin;
