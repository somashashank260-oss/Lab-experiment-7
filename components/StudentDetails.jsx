
function StudentDetails({ student }) {
  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {student.name}</p>
      <p>Register Number: {student.reg}</p>
      <p>Department: {student.dept}</p>
      <p>CGPA: {student.cgpa}</p>
      <p>Academic Status: {student.status}</p>
    </div>
  )
}

export default StudentDetails
