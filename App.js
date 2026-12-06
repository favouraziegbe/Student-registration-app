import React, { useState } from "react";
import "./App.css";

function App() {
  const [studentName, setStudentName] = useState("");
    const [course, setCourse] = useState("");
      const [students, setStudents] = useState([]);

        const addStudent = (e) => {
            e.preventDefault();

                if (studentName.trim() === "" || course.trim() === "") {
                      alert("Please enter student name and course");
                            return;
                                }

                                    const newStudent = {
                                          id: Date.now(),
                                                name: studentName,
                                                      course: course,
                                                          };

                                                              setStudents([...students, newStudent]);

                                                                  setStudentName("");
                                                                      setCourse("");
                                                                        };

                                                                          const deleteStudent = (id) => {
                                                                              setStudents(students.filter((student) => student.id !== id));
                                                                                };

                                                                                  return (
                                                                                      <div className="container">
                                                                                            <h1>Student Registration App</h1>

                                                                                                  <form onSubmit={addStudent}>
                                                                                                          <input
                                                                                                                    type="text"
                                                                                                                              placeholder="Enter student name"
                                                                                                                                        value={studentName}
                                                                                                                                                  onChange={(e) => setStudentName(e.target.value)}
                                                                                                                                                          />

                                                                                                                                                                  <input
                                                                                                                                                                            type="text"
                                                                                                                                                                                      placeholder="Enter course"
                                                                                                                                                                                                value={course}
                                                                                                                                                                                                          onChange={(e) => setCourse(e.target.value)}
                                                                                                                                                                                                                  />

                                                                                                                                                                                                                          <button type="submit">Register Student</button>
                                                                                                                                                                                                                                </form>

                                                                                                                                                                                                                                      <h2>Registered Students</h2>

                                                                                                                                                                                                                                            {students.length === 0 ? (
                                                                                                                                                                                                                                                    <p>No students registered yet.</p>
                                                                                                                                                                                                                                                          ) : (
                                                                                                                                                                                                                                                                  students.map((student) => (
                                                                                                                                                                                                                                                                            <div className="student-card" key={student.id}>
                                                                                                                                                                                                                                                                                        <h3>{student.name}</h3>
                                                                                                                                                                                                                                                                                                    <p>Course: {student.course}</p>

                                                                                                                                                                                                                                                                                                                <button onClick={() => deleteStudent(student.id)}>
                                                                                                                                                                                                                                                                                                                              Delete
                                                                                                                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                            ))
                                                                                                                                                                                                                                                                                                                                                                  )}
                                                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                                                        export default App;
