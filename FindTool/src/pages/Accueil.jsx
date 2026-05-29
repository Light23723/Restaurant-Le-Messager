import HomeSection from "../components/sections/Home";
import AproposSection from "../components/sections/Apropos";
import BlogSection from "../components/sections/Apropos";
import PopulaireSection from "../components/sections/Populaire";
import MenuSection from "../components/sections/Menu";
import CommandeSection from "../components/sections/Commande";
import Navbar from "../components/layout/navbar";

function HomePage() {
  return (
    <>
      <Navbar/>
      <HomeSection/>
      <AproposSection />
    </>
  );
}

export default HomePage;
