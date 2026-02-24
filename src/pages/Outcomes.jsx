import { outcomes } from "../data/outcomes";

export default function Outcomes() {
  return (
    <div>
      <h2>Learning Outcomes</h2>
      {outcomes.map(outcome => (
        <div key={outcome.title} style={{ marginBottom: "15px" }}>
          <h3>{outcome.title}</h3>
          <p>{outcome.description}</p>
        </div>
      ))}
    </div>
  );
}