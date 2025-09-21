import { useEffect, useState } from 'react'
import './App.css'
import  Navbar  from './components/Navbar'
import Filter from './components/Filter'
import {apiUrl,filterData} from "./data"
import Cards from "./components/Cards"
import {toast} from "react-toastify"
function App() {
  const[courses,setCourses]= useState(null)
  const [category,setCategory]= useState(filterData[0].title)
  useEffect(()=>
  {
    const fetchData= async ()=>
    {
      try {
        const res= await fetch(apiUrl)
        const output= await res.json()
        setCourses(output.data)
        console.log(output.data);
        
        
      } catch (error) {
        toast.error("Something Wrong")
        
        
      }
    }
    fetchData()
  },[])
return(
 <div className='min-h-screen flex flex-col'>
    <div>
    <Navbar/>
    </div>
    <div>
    <Filter filterData={filterData}
            category={category} setCategory={setCategory}/>
    </div>
    <div className='w-11/12 max-w-[1200px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]'>
      <Cards courses={courses} category={category}/>
    </div>
 </div>

    
)
}

export default App
