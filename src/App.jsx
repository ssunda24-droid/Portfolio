import { profile, projects, journey, education, skills, focus, stats } from './data.js';
import AboutSection from './components/AboutSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import FocusSection from './components/FocusSection.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import SkillsSection from './components/SkillsSection.jsx';
import WorkSection from './components/WorkSection.jsx';

export default function App() {
  return <div className="min-h-screen bg-bg font-sans text-fg antialiased">
    <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-bg" href="#work">Skip to projects</a>
    <Header name={profile.name}/>
    <main>
      <HeroSection profile={profile}/>
      <FocusSection focus={focus}/>
      <WorkSection projects={projects} github={profile.github}/>
      <AboutSection education={education} stats={stats}/>
      <ExperienceSection journey={journey}/>
      <SkillsSection skills={skills}/>
      <ContactSection profile={profile}/>
    </main>
    <Footer profile={profile}/>
  </div>;
}
