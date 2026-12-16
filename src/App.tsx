import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from "./pages/Dashboard";
import  SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Tasks from "./pages/Tasks";
import Projects from "./pages/Projects";
import AppLayout from "./components/Layout/AppLayout";
import Calendar from './pages/Calendar';


function App() {
  
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/Dashboard" replace />} />

        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/calendar" element={<Calendar />} />
      </Route>
    </Routes>
  )
}

export default App
