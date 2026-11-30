import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  CartesianGrid, ResponsiveContainer,
} from "recharts";
import useLocalStorage from "../hooks/useLocalStorage";

const GOAL = 2000;
const dateKey = (d) => d.toLocaleDateString("en-CA"); // YYYY-MM-DD

export default function Tracker() {
  const [entries, setEntries] = useLocalStorage("entries", []);
  const [type, setType] = useState("meal");
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [error, setError] = useState("");

  const today = dateKey(new Date());
  const todayEntries = entries.filter((e) => e.date === today);

  const eaten = todayEntries.filter((e) => e.type === "meal").reduce((s, e) => s + e.calories, 0);
  const burned = todayEntries.filter((e) => e.type !== "meal").reduce((s, e) => s + e.calories, 0);
  const percent = Math.min(100, Math.round((eaten / GOAL) * 100));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter a name.");
    if (!calories || Number(calories) <= 0) return setError("Calories must be a positive number.");
    setError("");
    setEntries([...entries, { id: Date.now(), type, name: name.trim(), calories: Number(calories), date: today }]);
    setName("");
    setCalories("");
  };

  const removeEntry = (id) => setEntries(entries.filter((e) => e.id !== id));

  // Weekly chart data (last 7 days)
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = dateKey(d);
    const day = entries.filter((e) => e.date === key);
    return {
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      Eaten: day.filter((e) => e.type === "meal").reduce((s, e) => s + e.calories, 0),
      Burned: day.filter((e) => e.type !== "meal").reduce((s, e) => s + e.calories, 0),
    };
  });

  const icons = { meal: "🍎", activity: "🚶", workout: "🏋️" };

  return (
    <div className="container py-5">
      <h1 className="fw-bold text-center mb-4">My Tracker</h1>

      {/* Daily summary */}
      <div className="row g-4 mb-4">
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center">
            <h6 className="text-muted">Calories eaten</h6>
            <h2 className="fw-bold text-success">{eaten}</h2>
            <small className="text-muted">Goal: {GOAL} kcal</small>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center">
            <h6 className="text-muted">Calories burned</h6>
            <h2 className="fw-bold text-danger">{burned}</h2>
            <small className="text-muted">Activities + workouts</small>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm p-4 text-center">
            <h6 className="text-muted">Goal progress</h6>
            <h2 className="fw-bold">{percent}%</h2>
            <div className="progress" style={{ height: "10px" }}>
              <div className="progress-bar bg-success" style={{ width: `${percent}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Form */}
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">Add entry</h5>
            <form onSubmit={handleSubmit}>
              <select className="form-select mb-3" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="meal">Meal</option>
                <option value="activity">Activity</option>
                <option value="workout">Workout</option>
              </select>
              <input
                className="form-control mb-3"
                placeholder="Name (e.g. Chicken salad)"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Calories"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
              />
              {error && <div className="alert alert-danger py-2">{error}</div>}
              <button className="btn btn-success w-100" type="submit">Add</button>
            </form>
          </div>
        </div>

        {/* Today's log */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-3">Today's log</h5>
            {todayEntries.length === 0 ? (
              <p className="text-muted text-center my-4">Nothing logged yet today. Add your first entry! 🌱</p>
            ) : (
              <ul className="list-group list-group-flush">
                {todayEntries.map((e) => (
                  <li className="list-group-item d-flex justify-content-between align-items-center" key={e.id}>
                    <span>{icons[e.type]} {e.name}</span>
                    <span>
                      <span className={`badge ${e.type === "meal" ? "bg-success" : "bg-danger"} me-2`}>
                        {e.type === "meal" ? "+" : "-"}{e.calories} kcal
                      </span>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => removeEntry(e.id)}>✕</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="card border-0 shadow-sm p-4 mt-4">
        <h5 className="fw-bold mb-3">Weekly overview</h5>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Eaten" fill="#2563eb" />
              <Bar dataKey="Burned" fill="#dc2626" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}