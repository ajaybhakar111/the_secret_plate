import { Routes, Route } from "react-router";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import Story from "./pages/Story.jsx";
import Signatures from "./pages/Signatures.jsx";
import Menu from "./pages/Menu.jsx";
import Gallery from "./pages/Gallery.jsx";
import Visit from "./pages/Visit.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="story" element={<Story />} />
        <Route path="signatures" element={<Signatures />} />
        <Route path="menu" element={<Menu />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="visit" element={<Visit />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}