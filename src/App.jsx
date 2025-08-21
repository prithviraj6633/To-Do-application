import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import ToDoForm from './components/ToDoForm';
import { ToDoProvider } from './context/ToDoContext';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <ToDoProvider>
     <Navbar/>
     <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/createTask" element={<ToDoForm/>}/>
     </Routes>
     </ToDoProvider>
     </BrowserRouter>
    </>
  )
}

export default App
