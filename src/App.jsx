import { BrowserRouter, Routes, Route } from "react-router-dom";
import Forminput from "./Pages/forminput";
import Mapping from "./Pages/Mapping";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Mapping />} />
          <Route path="/chat" element={<Forminput />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
