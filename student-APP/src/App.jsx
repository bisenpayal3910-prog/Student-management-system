import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <div className="app-layout">

        <Sidebar />

        <main className="main-content">

          <Navbar />

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/students" element={<Students />} />

          </Routes>

        </main>

      </div>

    </BrowserRouter>

  );

}

export default App;