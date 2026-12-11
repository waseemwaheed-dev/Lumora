import useLenis from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import AiHero from "./components/AiHero";
import AiPitch from "./components/AiPitch";
import AiBenefits from "./components/AiBenefits";
import AiFeaturesacard from "./components/AiFeaturesacard";
import AiBanners from "./components/AiBanners";
import AiProducts from "./components/AiProducts";
import AiCta from "./components/AiCta";
import AiFaqs from "./components/AiFaqs";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  useLenis();

  return (
    <>
      <Navbar />
      <AiHero />
      <AiPitch />
      <AiBenefits />
      <AiFeaturesacard />
      <AiBanners />
      <AiProducts />
      <AiCta />
      <AiFaqs />
      <Footer />
    </>
  );
}

export default App;