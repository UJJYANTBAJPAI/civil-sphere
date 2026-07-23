import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CurrentAffairs from "./pages/CurrentAffairs";
import NCERT from "./pages/NCERT";
import Constitution from "./pages/Constitution";
import History from "./pages/History";
import Geography from "./pages/Geography";
import Economy from "./pages/Economy";
import Environment from "./pages/Environment";
import ScienceTech from "./pages/ScienceTech";
import InternationalRelations from "./pages/InternationalRelations";
import MockTests from "./pages/MockTests";
import Downloads from "./pages/Downloads";
import About from "./pages/About";
import Contact from "./pages/Contact";
import StudyWorkspace from "./pages/StudyWorkspace";
import TestRunner from "./pages/TestRunner";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/current-affairs"
          element={<CurrentAffairs />}
        />

        <Route
          path="/ncert"
          element={<NCERT />}
        />

        <Route
          path="/constitution"
          element={<Constitution />}
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="/geography"
          element={<Geography />}
        />

        <Route
          path="/economy"
          element={<Economy />}
        />

        <Route
          path="/environment"
          element={<Environment />}
        />

        <Route
          path="/science-tech"
          element={<ScienceTech />}
        />

        <Route
          path="/international-relations"
          element={<InternationalRelations />}
        />

        <Route
          path="/mock-tests"
          element={<MockTests />}
        />

        <Route
          path="/downloads"
          element={<Downloads />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/study/:subjectId/:chapterId"
          element={<StudyWorkspace />}
        />

        <Route
          path="/test/:testId"
          element={<TestRunner />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;