import React, { useEffect, useState } from 'react';
import '../styles/table.css';
import { useNavigate } from 'react-router-dom';

function Home() {

  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  // FETCH DATA (like your fetch in file manager)
  useEffect(() => {
    fetch('http://localhost:5000/students')
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  // DELETE FUNCTION
  function deleteStudent(id) {
    fetch(`http://localhost:5000/students/${id}`, {
      method: 'DELETE'
    })
    .then(() => {
      // refresh data after delete
      setStudents(students.filter(student => student._id !== id));
    });
  }

  return (
    <div className="table-container">
    <div>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Student List
      </h1>
      <button onClick={() => navigate('/add')}>
        Add Student
      </button>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>College</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.college}</td>
              <td>{student.email}</td>
              <td>
                <button className="edit-btn" onClick={() => navigate(`/edit/${student._id}`)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteStudent(student._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
    </div>
  );
}

export default Home;