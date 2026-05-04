// IMPORTING MODULES
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// CREATING APP and USING the MODULES
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DATABASE CONNECTION
const mongodbURL = 'mongodb://naveenbasavarajachar25_db_user:Naveenachar%4025@ac-s0fittk-shard-00-00.ddfglyf.mongodb.net:27017,ac-s0fittk-shard-00-01.ddfglyf.mongodb.net:27017,ac-s0fittk-shard-00-02.ddfglyf.mongodb.net:27017/?ssl=true&replicaSet=atlas-11iq8o-shard-0&authSource=admin&appName=NaveenAchar';
mongoose.connect(mongodbURL)
.then(() => console.log("Connected to MongoDB"))
    .catch(() => console.log("MongoDB Connection Error!"));

// BLUEPRINT/SCHEMA OF THE DATABASE
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  college: { type: String, required: true },
  class: String,
  section: String,
  email: { type: String, required: true },
  course: [String]
});

const Student = mongoose.model("Student", studentSchema);

// CREATING STUDENTS
app.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added Successfully");
  } catch (err) {
    res.send("Error adding student");
  }
});

// READ STUDENTS ALL
app.get('/students', async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

// READ STUDENTS PARTICULAR (BY ID)
app.get('/students/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

// UPDATE STUDENTS
app.put('/students/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.send("Student Updated");
});

// DELETE STUDENTS
    app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Student Deleted");
    });

app.listen(5000, () => {
  console.log("Server running on port 5000");
});