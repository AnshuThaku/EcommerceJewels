import Hero from "../../components/home/Hero/Hero";
import Navbar from "../../components/layout/Navbar/Navbar";
import Footer from "../../components/layout/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero/>

      <div className="h-[200vh]">
        Home Page
      </div>

      <Footer />
    </>
  );
};

export default Home;