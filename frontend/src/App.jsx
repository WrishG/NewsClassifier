import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './pages/Home';
import Classify from './pages/Classify';
import Results from './pages/Results';
import About from './pages/About';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/classify" element={<Classify />} />
        <Route path="/results"  element={<Results />} />
        <Route path="/about"    element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
