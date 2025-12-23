import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { Homepage } from "./pages/homepage";
import MicTest from "./pages/mic_test";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/mic-test" element={<MicTest />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
