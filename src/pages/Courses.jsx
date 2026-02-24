import { useState } from "react";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

export default function Courses() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? courses
      : courses.filter(course => course.level === filter);

  return (
    <div>
      <h2>Courses</h2>

      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Lower Division")}>Lower Division</button>
      <button onClick={() => setFilter("Core")}>Core</button>
      <button onClick={() => setFilter("Upper Division")}>Upper Division</button>

      {filtered.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}