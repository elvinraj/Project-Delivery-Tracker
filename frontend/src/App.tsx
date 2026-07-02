import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Loyout/index.tsx";

import Dashboard from "./pages/Dashboard/index.tsx";
import Projects from "./pages/Projects/index.tsx";
import PeojectDetails from "./pages/projectDetail/index.tsx";
import RiskRegister from "./pages/RiskRegister/index.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projectdetails" element={<PeojectDetails />} />
          <Route path="riskregister" element={<RiskRegister />} />
        </Route>
      </Routes>
    </BrowserRouter>
    // <h1>Hello</h1>
  );
}

export default App;
