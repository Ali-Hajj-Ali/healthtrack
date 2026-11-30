import { Link } from "react-router-dom";
import { FaAppleAlt, FaDumbbell, FaChartLine } from "react-icons/fa";
import "./Home.css";

const features = [
  {
    icon: <FaAppleAlt />,
    title: "Meal Tracking",
    text: "Log what you eat and keep an eye on your daily calories.",
  },
  {
    icon: <FaDumbbell />,
    title: "Workout Logging",
    text: "Record your workouts and activities and see the calories you burn.",
  },
  {
    icon: <FaChartLine />,
    title: "Progress Charts",
    text: "See your weekly activity in simple, colorful charts.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero text-white text-center d-flex align-items-center">
        <div className="container py-5">
          <h1 className="display-3 fw-bold">Track your health, every day</h1>
          <p className="lead mx-auto hero-text">
            Log your meals, workouts and daily activities in one place and
            watch your progress grow.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
            <Link to="/tracker" className="btn btn-light btn-lg fw-semibold">
              Start Tracking
            </Link>
            <Link to="/about" className="btn btn-outline-light btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-2">Everything you need</h2>
        <p className="text-center text-muted mb-5">
          Simple tools to help you build healthy habits.
        </p>
        <div className="row g-4">
          {features.map((f) => (
            <div className="col-12 col-md-4" key={f.title}>
              <div className="card feature-card h-100 border-0 shadow-sm text-center p-4">
                <div className="feature-icon mx-auto mb-3">{f.icon}</div>
                <h5 className="fw-bold">{f.title}</h5>
                <p className="text-muted mb-0">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-light text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Ready to feel better?</h2>
          <p className="text-muted">
            Start logging today. It takes less than a minute.
          </p>
          <Link to="/tracker" className="btn btn-success btn-lg px-5">
            Get Started
          </Link>
        </div>
      </section>
    </>
  );
}