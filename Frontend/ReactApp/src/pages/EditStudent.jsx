import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/form.css';

function EditStudent() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    college: '',
    class: '',
    section: '',
    email: '',
    course: ''
  });

  // FETCH SINGLE STUDENT
  useEffect(() => {
    fetch(`http://localhost:5000/students/${id}`)
      .then(res => res.json())
      .then(data => setFormData(data));
  }, [id]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch(`http://localhost:5000/students/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(() => {
      alert("Student Updated");
      navigate('/');
    });
  }

  return (
    <div className="form-container">
    <div>
      <h1>Edit Student</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} onChange={handleChange} required />
        <input name="age" value={formData.age} onChange={handleChange} />
        <input name="college" value={formData.college} onChange={handleChange} required />
        <input name="class" value={formData.class} onChange={handleChange} />
        <input name="section" value={formData.section} onChange={handleChange} />
        <input name="email" value={formData.email} onChange={handleChange} required />
        <input name="course" value={formData.course} onChange={handleChange} />

        <button type="submit">Update Student</button>
      </form>

    </div>
    </div>
  );
}

export default EditStudent;