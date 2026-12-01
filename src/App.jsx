import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import DeveloperTerminal from "./components/DeveloperTerminal";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

// Secondary routes are code-split so the homepage bundle stays small.
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary>
          <Suspense fallback={<div style={{ minHeight: "70vh" }} aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <DeveloperTerminal />
    </>
  );
}
