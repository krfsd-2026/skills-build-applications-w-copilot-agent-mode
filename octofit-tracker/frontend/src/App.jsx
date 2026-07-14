import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function Home() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness app for teams, activities, and leaderboards.
          </p>
          <div className="d-flex gap-3 mt-4">
            <a className="btn btn-primary btn-lg" href="http://localhost:8000/api/health">
              Check API
            </a>
            <Link className="btn btn-outline-secondary btn-lg" to="/about">
              Learn More
            </Link>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h2 className="h4">What you get</h2>
              <ul className="list-unstyled mt-3 mb-0">
                <li>• Activity tracking</li>
                <li>• Team challenges</li>
                <li>• Competitive leaderboard</li>
                <li>• Workout suggestions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="container py-5">
      <h2 className="mb-3">Built for the full stack</h2>
      <p className="text-muted">
        React 19, Vite, Express, TypeScript, and MongoDB work together to power the OctoFit experience.
      </p>
      <Link className="btn btn-primary mt-3" to="/">
        Back home
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">OctoFit</Link>
          <div className="navbar-nav ms-auto">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
