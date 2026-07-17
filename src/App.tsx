import { Navigate, Route, Routes } from "react-router-dom";
import { RegisterPage } from "./pages/merchant/register/RegisterPage";

function App() {
  return (
    <Routes>
      <Route path="/merchant/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/merchant/register" replace />} />
    </Routes>
  );
}

export default App;
