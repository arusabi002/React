import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";

import Home from "./pages/Home/Home";
import Blog from "./pages/Blog/Blog";
import BlogPost from "./pages/BlogPost/BlogPost";
import About from "./pages/About/About";
import Category from "./pages/Category/Category";
import Author from "./pages/Author/Author";
import Contact from "./pages/Contact/Contact";
import Privacy from "./pages/Privacy/Privacy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog-post" element={<BlogPost />} />
          <Route path="about" element={<About />} />
          <Route path="category" element={<Category />} />
          <Route path="author" element={<Author />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
