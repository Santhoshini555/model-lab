import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import AddStudentPage from "./pages/AddStudentPage";
import StudentListPage from "./pages/StudentListPage";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/add-student"
            element={isLoggedIn ? <AddStudentPage /> : <Navigate to="/login" replace />}
          />
          <Route
            path="/students"
            element={isLoggedIn ? <StudentListPage /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
