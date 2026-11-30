import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-white-50 py-4 mt-5">
      <div className="container text-center">
        <h5 className="text-white">🌿 HealthTrack</h5>
        <div className="d-flex justify-content-center gap-3 flex-wrap my-3">
          <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
          <Link to="/about" className="text-white-50 text-decoration-none">About</Link>
          <Link to="/features" className="text-white-50 text-decoration-none">Features</Link>
          <Link to="/contact" className="text-white-50 text-decoration-none">Contact</Link>
        </div>
        <small>© {new Date().getFullYear()} HealthTrack · CSCI426 Project</small>
      </div>
    </footer>
  );
}