import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Home from "./pages/Home";

const WhoWeAre = lazy(() => import("./pages/who-we-are/WhoWeAre"));
const OurStory = lazy(() => import("./pages/who-we-are/OurStory"));
const Mission = lazy(() => import("./pages/who-we-are/Mission"));
const Vision = lazy(() => import("./pages/who-we-are/Vision"));
const CoreValues = lazy(() => import("./pages/who-we-are/CoreValues"));
const Leadership = lazy(() => import("./pages/who-we-are/Leadership"));
const Governance = lazy(() => import("./pages/who-we-are/Governance"));
const Transparency = lazy(() => import("./pages/who-we-are/Transparency"));
const WhatWeDo = lazy(() => import("./pages/what-we-do/WhatWeDo"));
const Programs = lazy(() => import("./pages/what-we-do/Programs"));
const Projects = lazy(() => import("./pages/what-we-do/Projects"));
const Scholars = lazy(() => import("./pages/what-we-do/Scholars"));
const Impact = lazy(() => import("./pages/what-we-do/Impact"));
const Gallery = lazy(() => import("./pages/what-we-do/Gallery"));
const Videos = lazy(() => import("./pages/what-we-do/Videos"));
const Downloads = lazy(() => import("./pages/what-we-do/Downloads"));
const Latest = lazy(() => import("./pages/Latest"));
const Donate = lazy(() => import("./pages/Donate"));
const Volunteer = lazy(() => import("./pages/Volunteer"));
const Contact = lazy(() => import("./pages/Contact"));
const Search = lazy(() => import("./pages/Search"));
const Legal = lazy(() => import("./pages/Legal"));
const NotFound = lazy(() => import("./pages/NotFound"));

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="route-loading" aria-busy="true" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="who-we-are" element={<WhoWeAre />} />
            <Route path="who-we-are/our-story" element={<OurStory />} />
            <Route path="who-we-are/mission" element={<Mission />} />
            <Route path="who-we-are/vision" element={<Vision />} />
            <Route path="who-we-are/core-values" element={<CoreValues />} />
            <Route path="who-we-are/leadership" element={<Leadership />} />
            <Route path="who-we-are/governance" element={<Governance />} />
            <Route path="who-we-are/transparency" element={<Transparency />} />
            <Route path="what-we-do" element={<WhatWeDo />} />
            <Route path="what-we-do/programs" element={<Programs />} />
            <Route path="what-we-do/projects" element={<Projects />} />
            <Route path="what-we-do/projects/sasakawa-young-scholars-program" element={<Scholars />} />
            <Route path="what-we-do/impact" element={<Impact />} />
            <Route path="what-we-do/gallery" element={<Gallery />} />
            <Route path="what-we-do/videos" element={<Videos />} />
            <Route path="what-we-do/downloads" element={<Downloads />} />
            <Route path="latest" element={<Latest />} />
            <Route path="donate" element={<Donate />} />
            <Route path="volunteer" element={<Volunteer />} />
            <Route path="contact" element={<Contact />} />
            <Route path="search" element={<Search />} />
            <Route path="privacy" element={<Legal kind="privacy" />} />
            <Route path="terms" element={<Legal kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
