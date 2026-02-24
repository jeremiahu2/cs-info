export default function Navbar({ setPage }) {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("courses")}>Courses</button>
      <button onClick={() => setPage("degrees")}>Degree Requirements</button>
      <button onClick={() => setPage("outcomes")}>Learning Outcomes</button>
    </nav>
  );
}