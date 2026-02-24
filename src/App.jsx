import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Degrees from "./pages/Degrees";
import Outcomes from "./pages/Outcomes";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div style={{ padding: "20px" }}>
      <Navbar setPage={setPage} />

      {page === "home" && <Home />}
      {page === "courses" && <Courses />}
      {page === "degrees" && <Degrees />}
      {page === "outcomes" && <Outcomes />}
    </div>
  );
}

export default App;