import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AssessmentPage } from "./pages/AssessmentPage";
import { ReportPage } from "./pages/ReportPage";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<AssessmentPage />} />
      <Route path="/report/:id" element={<ReportPage />} />
    </Routes>
  </BrowserRouter>
);

export default App;
