import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/home";

const Projects = lazy(() => import("./pages/projects"));
const ProjectCase = lazy(() => import("./pages/project-case"));
const AboutMe = lazy(() => import("./pages/about-me"));
const Contacts = lazy(() => import("./pages/contacts"));
const NotFound = lazy(() => import("./pages/404"));

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectCase />} />
          <Route path="/about-me" element={<AboutMe />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}
