import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import Register from "./auth/register";
import Login from "./auth/login";
import Courses from "./components/courses";
import Course from "./components/courseCard";
import CourseDetail from "./components/courseDetail";
import ShowVideo from "./components/showVideo";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";


const App = () => {
  
  const [course, setCourse] = useState([
    {id: 1, titre: "robotic", description:"lorem lorem lorem", nbrVideo:"13", image:"/robotic.PNG" , videos : ["video1", "video2", "video3" ]},
    {id: 2, titre: "AI", description:"lorem lorem lorem", nbrVideo:"10", image:"/AI.PNG", videos : ["video1", "video2", "video3" ]},
    {id: 3, titre: "la memoire", description:"lorem lorem lorem", nbrVideo:"5", image:"/memoire.png", videos : ["video1", "video2", "video3" ]}
  ])
  
  return ( 
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/courseDetail/:id" element={<CourseDetail course={course}/>}/>
        <Route path="/videos/:video" element={<ShowVideo/>}/>
        <Route path="/courses" element={<Courses Course={Course} course={course}/>}/>
      </Routes>
    </BrowserRouter>
   );
}
 
export default App;