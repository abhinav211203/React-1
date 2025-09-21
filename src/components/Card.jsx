import React from 'react'
import {FcLike, FcLikePlaceholder} from "react-icons/fc"
import { toast } from 'react-toastify'
const Card = ({course,LikedCourses, setLikedCourses}) => {
  function clickHandler()
  {
    if(LikedCourses.includes(course.id))
    {
      setLikedCourses((prev)=> prev.filter((cid)=>(cid!==course.id)))
      toast.warning("Liked removed")
    }
      else{
            if(LikedCourses.length==0)
            {
              setLikedCourses([course.id])
            }
            else{
              setLikedCourses((prev)=>[...prev, course.id])
            }
            toast.success("Liked Successfully")
      }

  }
  return (
    <div className='w-[300px] bg-orange-200 rounded-md overflow-hidden opacity-200'>
        <div className='relative'>
            <img src={course.image.url}></img>
            
            <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-3 grid place-items-center'>
                <button onClick={clickHandler}>
                  {
                    LikedCourses.includes(course.id) ? (<FcLike size={35}/>) :(<FcLikePlaceholder size={35}/> )
                  }
                                         
                </button>
            </div>
            </div>
            <div className='p-4 '>
                <p className='text-blue-400 font-semibold text-lg leading-6'>{course.title}</p>
                <p className='mt-2 text-black'>
                  {course.description.length>100? (course.description.substr(0,100))+"....":(course.description)}</p>

            </div>
        
    </div>
  )
}

export default Card