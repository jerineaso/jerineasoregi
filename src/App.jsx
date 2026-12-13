import { useEffect } from 'react';
import Cursor from './components/Cursor.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Experience from './pages/Experience.jsx';
import Contact from './pages/Contact.jsx';
import { pages, profile, projects } from './data/portfolio.js';
import { useExperienceYears } from './hooks/useExperienceYears.js';
import { useHashRoute } from './hooks/useHashRoute.js';

export default function App({ path: forcedPath }) {
  const routed = useHashRoute();
  const path = forcedPath ?? routed;
  const years = useExperienceYears(profile.startDate);

  const projectSlug = path.startsWith('/projects/') ? path.slice('/projects/'.length) : null;
  const project = projectSlug ? projects.find((item) => item.slug === projectSlug) : null;

  useEffect(() => {
    const page = pages.find((item) => item.path === path);
    document.title = project
      ? `${project.title} | ${profile.name}`
      : (page ?? pages[0]).title;
    window.scrollTo(0, 0);
  }, [path, project]);

  let content;
  if (path === '/about') content = <About />;
  else if (path === '/projects') content = <Projects />;
  else if (projectSlug) content = <ProjectDetail project={project} />;
  else if (path === '/experience') content = <Experience years={years} />;
  else if (path === '/contact') content = <Contact />;
  else content = <Home years={years} />;

  return (
    <>
      <Cursor />
      <div className="container main_container">
        <Sidebar current={path} />
        <div className="playground">
          {/* key re-mounts the wrapper so each page fades in */}
          <div key={path} className="page">
            {content}
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
}
