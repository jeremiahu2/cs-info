import { degrees } from "../data/degrees";

export default function Degrees() {
  return (
    <div>
      <h2>Degree Requirements</h2>
      {degrees.map(degree => (
        <div key={degree.name} style={{ marginBottom: "20px" }}>
          <h3>{degree.name}</h3>
          <p>Core Courses: {degree.core.join(", ")}</p>
          <p>{degree.electives}</p>
        </div>
      ))}
    </div>
  );
}