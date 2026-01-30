import { useEffect} from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Dashboard from "./components/dashboard/Dashboard";
import Cases from "./components/cases/Cases";
import CaseDetail from "./components/caseform/CaseDetail";





function App() {
  const navigate = useNavigate();
  

  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/') {
      navigate('/dashboard');
    }
  }, [])

  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/cases" element={<Cases />} />
      <Route path="/cases/:caseId" element={<CaseDetail />} />
    </Routes>

  );
}

export default App;
