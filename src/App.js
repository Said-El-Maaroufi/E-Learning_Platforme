import HomePage from "./components/HomePage";
import Navbar from "./components/Navbar";
import Register from "./auth/register";
import Login from "./auth/login";
import { BrowserRouter, Route, Routes } from "react-router-dom";


const App = () => {
  
  
  return ( 
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
   );
}
 
export default App;