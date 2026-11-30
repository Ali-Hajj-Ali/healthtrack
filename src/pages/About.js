export default function About() {
  return (
    <div className="container py-5">
      <h1 className="fw-bold text-center mb-4">About HealthTrack</h1>

      <div className="row align-items-center g-4 mb-5">
        <div className="col-md-6">
          <h4 className="text-success">Our mission</h4>
          <p className="text-muted">
            HealthTrack helps people build healthy habits by making it easy to
            log meals, activities and workouts in one simple place. Small daily
            steps lead to big changes over time.
          </p>
          <p className="text-muted">
            This project was built as part of the CSCI426 Advanced Web
            Programming course using React.
          </p>
        </div>
        <div className="col-md-6 text-center">
          <div className="display-1">🥗🏃‍♂️🧘</div>
        </div>
      </div>

      <h4 className="text-center mb-4">Why track your wellness?</h4>
      <div className="row g-4 mb-5">
        {[
          ["Stay aware", "Knowing what you eat and how you move helps you make better choices."],
          ["Stay motivated", "Seeing your progress in charts keeps you going."],
          ["Stay consistent", "Daily logging turns healthy actions into habits."],
        ].map(([title, text]) => (
          <div className="col-12 col-md-4" key={title}>
            <div className="card border-0 shadow-sm h-100 p-3 text-center">
              <h5 className="fw-bold">{title}</h5>
              <p className="text-muted mb-0">{text}</p>
            </div>
          </div>
        ))}
      
      </div>
    </div>
  );
}