import SocialLogin from "./SocialLogin";

function App() {
  return (
    <section style={{ gap: "10px", display: "flex", flexDirection: "column" }}>
      <SocialLogin bg="Facebook"></SocialLogin>
      <SocialLogin bg="Apple"></SocialLogin>
      <SocialLogin bg="Dribbble"></SocialLogin>
      <SocialLogin bg="Twitch"></SocialLogin>
    </section>
  );
}

export default App;
