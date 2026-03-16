import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplicationDetails from "./pages/ApplicationDetails";
import NavBar from "./components/NavBar";
import { useAuth } from "./context/AuthContext";
import Welcome from "./pages/Welcome";
import AdminDashboard from "./pages/AdminDashboard";
import ApplicationForm from "./pages/ApplicationForm";
import Downloads from "./pages/Download";
import Notifications from "./pages/Notifications";

function App() {
  const { token } = useAuth();
  return (
    <BrowserRouter>

      <NavBar />

      <Routes>

        <Route path="/" element={token ? <Home /> : <Welcome />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/application/:id" element={<ApplicationDetails />} />

        <Route path="/downloads" element={<Downloads />} />

        <Route path="/notifications" element={<Notifications />} />
        
        <Route path="/admin/create" element={<ApplicationForm />} />

        <Route path="/admin/edit/:id" element={<ApplicationForm />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;