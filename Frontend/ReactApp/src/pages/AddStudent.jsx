import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddStudent() {

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    college: '',
    class: '',
    section: '',
    email: '',
    course: ''
  });

  const navigate = useNavigate();

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch('http://localhost:5000/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
    .then(() => {
      alert("Student Added");
      navigate('/');
    });
  }

  return (
    <div>
      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="age" placeholder="Age" onChange={handleChange} />
        <input name="college" placeholder="College" onChange={handleChange} required />
        <input name="class" placeholder="Class" onChange={handleChange} />
        <input name="section" placeholder="Section" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="course" placeholder="Course" onChange={handleChange} />

        <button type="submit">Add Student</button>
      </form>

    </div>
  );
}

export default AddStudent;