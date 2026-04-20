import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-logo">
          <div className="nav-logo-icon">📰</div>
          <span className="gradient-text">NewsClassifier</span>
        </div>
        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/classify">Classify</NavLink></li>
          <li><NavLink to="/results">Results</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
        <div className="nav-cta">
          <button className="btn btn-primary" onClick={() => navigate('/classify')}>
            Try it Now →
          </button>
        </div>
      </div>
    </nav>
  );
}
