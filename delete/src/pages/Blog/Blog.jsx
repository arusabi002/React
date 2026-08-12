import BlogHero from "./BlogHero/BlogHero";
import AllBlogs from "./AllBlogs/AllBlogs";
import Categories from "../Home/Categories/Categories";
import JoinTeam from "../Home/JoinTeam/JoinTeam";

const Blog = () => {
  return (
    <>
      <BlogHero />
      <AllBlogs />
      <Categories title="All Categories" align="left" />
      <JoinTeam />
    </>
  );
};

export default Blog;
