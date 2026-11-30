import { Link } from "react-router-dom";

const features = [
  { icon: "🍎", title: "Meal logging", text: "Record what you eat and see your daily calorie intake." },
  { icon: "🏃", title: "Activity tracking", text: "Log walks, runs and other daily movement." },
  { icon: "📊", title: "Weekly charts", text: "Compare calories eaten and burned across the last 7 days." },
  { icon: "🎯", title: "Daily goal", text: "Track your calorie goal with a clear progress bar." },
  { icon: "💾", title: "Saved automatically", text: "Your data stays in your browser, so no account is needed." },
];

export default function Features() {
  return (
    <div className="container py-5">
      <h1 className="fw-bold text-center mb-2">Features</h1>
      <p className="text-center text-muted mb-5">Everything you need to stay on track.</p>

      <div className="row g-4 justify-content-center">
        {features.map((f) => (
          <div className="col-12 col-md-6 col-lg-4" key={f.title}>
            <div className="card border-0 shadow-sm h-100 p-4">
              <div style={{ fontSize: "2.5rem" }}>{f.icon}</div>
              <h5 className="fw-bold mt-2">{f.title}</h5>
              <p className="text-muted mb-0">{f.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link to="/tracker" className="btn btn-success btn-lg">Try the tracker</Link>
      </div>
    </div>
  );
}