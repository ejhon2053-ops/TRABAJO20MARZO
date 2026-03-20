import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Tabla from "./pages/Tabla";
import Cards from "./pages/Cards";
import Navigation from "./components/Navigation";

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tabla" element={<Tabla />} />
        <Route path="/cards" element={<Cards />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;