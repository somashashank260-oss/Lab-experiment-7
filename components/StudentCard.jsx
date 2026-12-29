
function StudentCard({ student, onSelect }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>Register No: {student.reg}</p>
      <p>Department: {student.dept}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Status: {student.status}</p>

      <button onClick={() => onSelect(student)}>
        View Details
      </button>
    </div>
  )
}

export default StudentCard
