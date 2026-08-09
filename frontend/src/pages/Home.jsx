
import Hero from "../componnets/hero/Hero";
import Slider from "../componnets/slider/Slider";

function Home() {
  return (
    <>
    
      <Hero />
      <Slider />

      <h1
        style={{
          textAlign: "center",
          marginTop: "80px",
          color: "white"
        }}
      >
        Welcome to Sportigram
      </h1>

    </>
  );
}

export default Home;