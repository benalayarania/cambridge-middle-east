import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { useLang } from "./lib/i18n";
import { STUDY_DESTINATIONS } from "./lib/routes";

// Everything except the landing page is split into its own chunk and loaded when first visited.
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const StudyAbroad = lazy(() => import("./pages/StudyAbroad"));
const ProgrammesHub = lazy(() => import("./pages/Programmes").then((m) => ({ default: m.ProgrammesHub })));
const ProgrammeLevel = lazy(() => import("./pages/Programmes").then((m) => ({ default: m.ProgrammeLevel })));
const ProgrammeDetail = lazy(() => import("./pages/Programmes").then((m) => ({ default: m.ProgrammeDetail })));
const LanguagesHub = lazy(() => import("./pages/Languages").then((m) => ({ default: m.LanguagesHub })));
const LanguagePage = lazy(() => import("./pages/Languages").then((m) => ({ default: m.LanguagePage })));
const TrainingHub = lazy(() => import("./pages/Training").then((m) => ({ default: m.TrainingHub })));
const TrainingDetail = lazy(() => import("./pages/Training").then((m) => ({ default: m.TrainingDetail })));
const Partners = lazy(() => import("./pages/Partners"));
const Faq = lazy(() => import("./pages/Faq"));
const Contact = lazy(() => import("./pages/Contact"));
const Confirmation = lazy(() => import("./pages/Confirmation"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Old links and bookmarks to /destinations keep working. */
function OldDestinations() {
  const { path } = useLang();
  return <Navigate to={path(STUDY_DESTINATIONS)} replace />;
}

// The same page tree is mounted twice: English at "/" and Arabic at "/ar".
const pages = (
  <>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="services" element={<Services />} />
    <Route path="study-abroad" element={<StudyAbroad />} />
    <Route path="study-abroad/programmes" element={<ProgrammesHub />} />
    <Route path="study-abroad/programmes/undergraduate" element={<ProgrammeLevel level="undergraduate" />} />
    <Route path="study-abroad/programmes/undergraduate/:slug" element={<ProgrammeDetail level="undergraduate" />} />
    <Route path="study-abroad/programmes/postgraduate" element={<ProgrammeLevel level="postgraduate" />} />
    <Route path="study-abroad/programmes/postgraduate/:slug" element={<ProgrammeDetail level="postgraduate" />} />
    <Route path="destinations" element={<OldDestinations />} />
    <Route path="language-courses" element={<LanguagesHub />} />
    <Route path="language-courses/english" element={<LanguagePage which="english" />} />
    <Route path="language-courses/german" element={<LanguagePage which="german" />} />
    <Route path="training" element={<TrainingHub />} />
    <Route path="training/:slug" element={<TrainingDetail />} />
    <Route path="partners" element={<Partners />} />
    <Route path="faq" element={<Faq />} />
    <Route path="contact" element={<Contact />} />
    <Route path="confirmation" element={<Confirmation />} />
    <Route path="*" element={<NotFound />} />
  </>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout lang="en" />}>{pages}</Route>
      <Route path="/ar" element={<Layout lang="ar" />}>{pages}</Route>
    </Routes>
  );
}
