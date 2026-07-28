import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import EducationalQualification from "./components/EducationalQualification";
import CurricularOwnership from "./components/CurricularOwnership";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Roles from "./components/Roles";
import ResourcePerson from "./components/ResourcePerson";
import EventOrganized from "./components/EventOrganized";
import ResearchGrant from "./components/ResearchGrant";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Consultancy from "./components/Consultancy";
import Membership from "./components/Membership";
import Research from "./components/Research";

// NEW IMPORT
import Login from "./components/Login";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/education" element={<Education />} />

        <Route
          path="/educationalqualification"
          element={<EducationalQualification />}
        />

        <Route
          path="/curricularownership"
          element={<CurricularOwnership />}
        />

        <Route
          path="/skills"
          element={<Skills />}
        />

        <Route
          path="/roles"
          element={<Roles />}
        />

        <Route
          path="/resourceperson"
          element={<ResourcePerson />}
        />

        <Route
          path="/membership"
          element={<Membership />}
        />

        <Route
          path="/events"
          element={<EventOrganized />}
        />

        <Route
          path="/experience"
          element={<Experience />}
        />

        <Route
          path="/research"
          element={<Research />}
        />

        <Route
          path="/researchgrant"
          element={<ResearchGrant />}
        />

        <Route
          path="/awards"
          element={<Awards />}
        />

        <Route
          path="/consultancy"
          element={<Consultancy />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;