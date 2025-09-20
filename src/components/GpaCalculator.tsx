import { useState } from "react";

type Grade = "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F" | "W";

interface Course {
  name: string;
  grade: Grade;
}

const gradePointMap: Record<Grade, number> = {
  "A": 4,
  "B+": 3.5,
  "B": 3,
  "C+": 2.5,
  "C": 2,
  "D+": 1.5,
  "D": 1,
  "F": 0,
  "W": 0,
};

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<Grade>("A");
  const [gpa, setGpa] = useState<number | null>(null);

  const addCourse = () => {
    if (!name.trim()) return;
    setCourses([...courses, { name, grade }]);
    setName("");
    setGrade("A");
  };

  const removeCourse = (index: number) => {
    setCourses(courses.filter((_, i) => i !== index));
  };

  const calculateGPA = () => {
    const validCourses = courses.filter(c => c.grade !== "W");
    if (validCourses.length === 0) {
      setGpa(0);
      return;
    }
    const totalPoints = validCourses.reduce((sum, c) => sum + gradePointMap[c.grade], 0);
    setGpa(parseFloat((totalPoints / validCourses.length).toFixed(2)));
  };

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-4">
      <h1 className="text-4xl font-extrabold text-pink-700 mb-6">🎓 GPA Calculator</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6 w-full max-w-lg">
        <input
          type="text"
          placeholder="ชื่อวิชา"
          value={name}
          onChange={e => setName(e.target.value)}
          className="flex-1 p-3 border border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <select
          value={grade}
          onChange={e => setGrade(e.target.value as Grade)}
          className="p-3 border border-pink-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          {["A","B+","B","C+","C","D+","D","F","W"].map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <button
          onClick={addCourse}
          className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-5 py-3 rounded-lg shadow"
        >
          เพิ่มวิชา
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mb-6">
        {courses.map((course, idx) => (
          <div key={idx} className="bg-pink-100 p-4 rounded-lg flex justify-between items-center shadow">
            <span className={course.grade === "F" ? "text-red-700 font-bold" : "font-medium"}>
              {course.name} - {course.grade}
            </span>
            <button
              onClick={() => removeCourse(idx)}
              className="bg-red-300 hover:bg-red-400 text-white px-3 py-1 rounded-lg shadow"
            >
              ลบ
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={calculateGPA}
        className="bg-pink-200 hover:bg-pink-300 text-pink-800 font-bold px-8 py-3 rounded-lg shadow mb-6"
      >
        คำนวณ GPA
      </button>

      {gpa !== null && (
        <div className="text-3xl font-extrabold text-pink-700 bg-pink-100 px-6 py-4 rounded-lg shadow">
          GPA ของคุณ: {gpa}
        </div>
      )}
    </div>
  );
}
