import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard.jsx';
import SectionHeading from './SectionHeading.jsx';

export default function WorkSection({ projects, github }) {
  return <section className="mx-auto max-w-[1440px] px-[5vw] py-16 lg:py-24" id="work">
    <SectionHeading title="Things I’ve built." subtitle="Side projects, client work, and experiments with AI.">
      <a className="group inline-flex shrink-0 items-center gap-4 text-[17px] text-fg" href={github} target="_blank" rel="noreferrer">
        More on GitHub
        <span className="grid size-14 place-items-center rounded-full border-2 border-line transition-all group-hover:border-fg group-hover:translate-x-1"><ArrowRight size={20}/></span>
      </a>
    </SectionHeading>
    <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
      {projects.map(project => <ProjectCard project={project} key={project.number}/>)}
    </div>
  </section>;
}
