import Hero from "./Hero/Hero";
import FeaturedPosts from "./FeaturedPosts/FeaturedPosts";
import AboutMission from "./AboutMission/AboutMission";
import Categories from "./Categories/Categories";
import SpecialPost from "./SpecialPost/SpecialPost";
import Authors from "./Authors/Authors";
import FeaturedLogos from "./FeaturedLogos/FeaturedLogos";
import Testimonials from "./Testimonials/Testimonials";
import JoinTeam from "./JoinTeam/JoinTeam";

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedPosts />
      <AboutMission />
      <Categories />
      <SpecialPost />
      <Authors />
      <FeaturedLogos />
      <Testimonials />
      <JoinTeam />
    </>
  );
};

export default Home;
