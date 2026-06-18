import React from 'react'

function Course() {
    const course = ["tamil","english","maths","science","social"]
  return (
    <div>
      <h1> List of Subjects</h1>
      
      <ul>
        {course.map((c,index)=>(
            <li key = {index}> {c} </li>
        ))}
      </ul>
    </div>
  )
}

export default Course
