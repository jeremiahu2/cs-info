export default function CourseCard({ course }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
      <h3>{course.id} - {course.title}</h3>
      <p>Level: {course.level}</p>
      <p>Credits: {course.credits}</p>
      <p>Outcomes: {course.outcomes.join(", ")}</p>
    </div>
  );
}