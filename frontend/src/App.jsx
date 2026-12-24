import React, { useEffect, useState } from "react";

const API = "/api/students";

function App() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");
    const [message, setMessage] = useState("");

    async function loadStudents() {
        try {
            const response = await fetch(API);

            if (!response.ok) {
                throw new Error("Unable to load students");
            }

            const data = await response.json();
            setStudents(data);
        } catch (error) {
            setMessage(error.message);
        }
    }

    useEffect(() => {
        loadStudents();
    }, []);

    async function addStudent(event) {
        event.preventDefault();

        try {
            const response = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    course
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage("Student added successfully");

            setName("");
            setEmail("");
            setCourse("");

            await loadStudents();

        } catch (error) {
            setMessage(error.message);
        }
    }

    async function deleteStudent(id) {
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setMessage("Student deleted successfully");

            await loadStudents();

        } catch (error) {
            setMessage(error.message);
        }
    }

    return (
        <div className="container">

            <h1>Student Management System</h1>

            <p>React + Node.js + MySQL Application</p>

            <form onSubmit={addStudent}>

                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                />

                <button type="submit">Add Student</button>

            </form>

            {message && <p className="message">{message}</p>}

            <h2>Student Records</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>
                                <button
                                    className="delete"
                                    onClick={() => deleteStudent(student.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default App;
