import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/form.css';

function AddStudent() {

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    college: '',
    customCollege: '',
    class: '',
    section: '',
    email: '',
    course: [],
    customCourse: ''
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

    // ✅ VALIDATION
    if (!formData.email.endsWith("@gmail.com")) {
      alert("Email must end with @gmail.com");
      return;
    }

    if (isNaN(formData.age)) {
      alert("Age must be a number");
      return;
    }

    // ✅ FINAL DATA PREPARATION
    let finalCollege =
      formData.college === "Other"
        ? formData.customCollege
        : formData.college;

    let finalCourses = [...formData.course];

    if (formData.course.includes("Other") && formData.customCourse) {
      finalCourses = finalCourses.filter(c => c !== "Other");
      finalCourses.push(formData.customCourse);
    }

    const finalData = {
      ...formData,
      college: finalCollege,
      course: finalCourses
    };

    // ✅ SEND TO BACKEND
    fetch('http://localhost:5000/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(finalData)
    })
    .then(() => {
      alert("Student Added");
      navigate('/');
    });
  }

  return (
    <div className="form-container">
      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>

        <input name="name" placeholder="Name" onChange={handleChange} required />

        <input name="age" placeholder="Age" onChange={handleChange} />

        {/* ✅ COLLEGE DROPDOWN */}
        <select name="college" onChange={handleChange} required>
          <option value="">Select College</option>
          <option value="MSRCASC">MSRCASC</option>
          <option value="RIT">RIT</option>
          <option value="IIT">IIT</option>
          <option value="Other">Other</option>
        </select>

        {/* ✅ SHOW INPUT IF OTHER SELECTED */}
        {formData.college === "Other" && (
          <input
            type="text"
            name="customCollege"
            placeholder="Enter College Name"
            onChange={handleChange}
          />
        )}

        <input name="class" placeholder="Class" onChange={handleChange} />

        <input name="section" placeholder="Section" onChange={handleChange} />

        <input name="email" placeholder="Email" onChange={handleChange} required />

        {/* ✅ MULTIPLE COURSES */}
        <label>Select Courses</label>
        <select
          multiple
          onChange={(e) => {
            const selected = Array.from(
              e.target.selectedOptions,
              option => option.value
            );
            setFormData({ ...formData, course: selected });
          }}
        >
          <option value="CS">Computer Science</option>
          <option value="AI">Artificial Intelligence</option>
          <option value="ML">Machine Learning</option>
          <option value="Other">Other</option>
        </select>

        {/* ✅ CUSTOM COURSE INPUT */}
        {formData.course.includes("Other") && (
          <input
            type="text"
            name="customCourse"
            placeholder="Enter Course"
            onChange={handleChange}
          />
        )}

        <button type="submit">Add Student</button>

      </form>
    </div>
  );
}

export default AddStudent;