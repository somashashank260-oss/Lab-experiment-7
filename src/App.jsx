
import { useState } from 'react'
import './App.css'

const students = [
  { name: 'Arun', reg: '101', dept: 'CSE', cgpa: 9.2, status: 'Excellent' },
  { name: 'Priya', reg: '102', dept: 'ECE', cgpa: 8.5, status: 'Good' },
  { name: 'Rahul', reg: '103', dept: 'IT', cgpa: 6.5, status: 'Average' }
]

function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <h1>Student Management System</h1>

      <h2>Student List</h2>

      {students.map(student => (
        <div className="card" key={student.reg}>
          <h3>{student.name}</h3>
          <p>Register No: {student.reg}</p>
          <p>Department: {student.dept}</p>
          <p>CGPA: {student.cgpa}</p>
          <button onClick={() => setSelected(student)}>
            View Details
          </button>
        </div>
      ))}

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Student Details</h2>
            <p>Name: {selected.name}</p>
            <p>Register No: {selected.reg}</p>
            <p>Department: {selected.dept}</p>
            <p>CGPA: {selected.cgpa}</p>
            <p>Status: {selected.status}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
