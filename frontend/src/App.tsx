import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Loyout/index.tsx";

import Dashboard from "./pages/Dashboard/index.tsx";
import Projects from "./pages/Projects/index.tsx";
import ProjectDetail from "./pages/ProjectDetail/index.tsx";
import RiskRegister from "./pages/RiskRegister/index.tsx";
import Basic from "./pages/BASIC_CRUD/index.tsx";
// import Tasks from "./pages/Tasks";
// import Teams from "./pages/Teams";
// import Reports from "./pages/Reports";
// import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projectdetail" element={<ProjectDetail />} />
          <Route path="riskregister" element={<RiskRegister />} />
          <Route path="basic" element={<Basic />} />
          {/*   <Route path="teams" element={<Teams />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
    // <h1>Hello</h1>
  );
}

export default App;
