import React, { useState } from 'react'
import Card from './Card' 

const Cards = ({ courses,category }) => {
  if (!courses) return <p>Loading...</p>; 
  const [LikedCourses, setLikedCourses]= useState([])
  let allCourses=[]
  if(category=="All")
  {
           allCourses = Object.values(courses).flat();
  }
  else
  {
             allCourses= courses[category]
  }


  return (
    <div className='flex flex-wrap justify-center gap-4 mb-4'>
      {allCourses.map((course, index) => (
        <Card key={index} course={course} LikedCourses={LikedCourses} setLikedCourses={setLikedCourses} />
      ))}
    </div>
  )
}

export default Cards
