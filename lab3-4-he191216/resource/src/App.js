import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CourseList from "./components/CourseList";
import CourseDetail from "./components/CourseDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/courses" element={<CourseList />} />
        <Route path="/detail/:id" element={<CourseDetail />} />
        <Route path="/" element={<Navigate to="/courses" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
