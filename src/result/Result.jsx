import React from 'react'
import {useParams,useNavigate} from 'react-router-dom'
import student from './student'

function Result() {

const { reg_no } = useParams()
 const navigate = useNavigate()
 const student1 = student.find(
 (stu) => stu.reg_no === reg_no
 )
 if (!student1) {
 return (
 <div>
 <h2>Student Not Found</h2>
 <button onClick={() => navigate("/")}>
 Back
 </button>
 </div>
 )
 }
 return (
 <div className="result">
 <h1>Student Result</h1>
 <h2>Name : {student1.name}</h2>
 <h3>Year : {student1.year}</h3>
 <h3>Department : {student1.dept}</h3>
 <table border="1">
 <thead>
 <tr>
 <th>Subject</th>
 <th>Marks</th>
 </tr>
 </thead>
 <tbody>
 {student1.subjects.map((sub, index) => (
 <tr key={index}>
 <td>{sub.name}</td>
 <td>{sub.marks}</td>
 </tr>
 ))}
 </tbody>
 </table>
 <button onClick={() => navigate("/")}>
 Back to Home
 </button>
 </div>
 )
}

export default Result
