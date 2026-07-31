import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import DetailPage from "./pages/DetailPage";

function App() {

  return (

    <BrowserRouter>

      <Header />
      <h3>Test Commit</h3>

      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/detail/:id" element={<DetailPage />} />

      </Routes>

      <Footer />

    </BrowserRouter>

  );

}

export default App;