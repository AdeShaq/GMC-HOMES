import { Route, Routes } from "react-router-dom"
import Navigationbar from "./components/Navigationbar"
import HomePage from "./pages/home/HomePage"
import AboutPage from "./pages/about/AboutPage"
import Services from "./pages/service/Services"
import Products from "./pages/products/Products"
import BlogPage from "./pages/blog/BlogPage"
import ContactUs from "./pages/contact/ContactUs"
import ProductDetails from "./pages/products/ProductDetails"
import CreateBlog from "./pages/blog/CreateBlog"
import BlogContent from "./pages/blog/BlogContent"
import BlogDetail from "./pages/blog/BlogDetail"


const App = () => {
  
  return (
    <>
      <Navigationbar />

      {/* define our routes here */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />  
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/create-blog" element={<CreateBlog />} />
      </Routes>
    </>
  )
}

export default App