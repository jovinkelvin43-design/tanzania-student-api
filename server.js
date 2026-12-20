const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = './students.json';

function readDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    const initialData = [
      { id: 1, name: "Kelvin Jovin", school: "Chidya Secondary", city: "Mtwara", combo: "PMC" }
    ];
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE));
}

// 1. GET: Kusoma wanafunzi wote
app.get('/api/students', (req, res) => {
  res.json(readDatabase());
});

// 2. POST: Kuongeza mwanafunzi mpya
app.post('/api/students', (req, res) => {
  const students = readDatabase();
  const newStudent = {
    id: Date.now(), // Inatengeneza ID ya kipekee isiyojirudia
    name: req.body.name,
    school: req.body.school,
    city: req.body.city,
    combo: req.body.combo
  };
  students.push(newStudent);
  fs.writeFileSync(DB_FILE, JSON.stringify(students, null, 2));
  res.status(201).json(newStudent);
});

// 3. DELETE: Kufuta mwanafunzi kwenye Database
app.delete('/api/students/:id', (req, res) => {
  const students = readDatabase();
  const idToDelete = String(req.params.id);
  const updatedStudents = students.filter(s => String(s.id) !== idToDelete);
  
  fs.writeFileSync(DB_FILE, JSON.stringify(updatedStudents, null, 2));
  console.log('🗑️ Amefutwa mwenye ID:', idToDelete);
  res.json({ message: 'Amefutwa kikamilifu' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('✅ Seva inawaka kwenye Port ' + PORT);
});
