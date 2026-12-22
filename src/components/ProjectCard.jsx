import { ArrowUpRight } from 'lucide-react';
import ProjectArt from './ProjectArt.jsx';

export default function ProjectCard({ project }) {
  return <article className="group relative flex flex-col">
    <ProjectArt tone={project.tone}/>
    <div className="mt-6 flex items-center gap-3 text-[15px] text-fg-2">
      <span>{project.category}</span><span aria-hidden="true">·</span><span>{project.year}</span>
    </div>
    <h3 className="mt-2 text-[clamp(22px,2vw,26px)] font-medium leading-snug text-fg">
      <a className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-8 focus-visible:after:outline-fg" href={project.url} target="_blank" rel="noreferrer">
        {project.title}
        <ArrowUpRight className="ml-1 inline-block align-[-2px] text-fg-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" size={22}/>
      </a>
    </h3>
    <p className="mt-3 text-[17px] leading-[1.6] text-fg-2">{project.description}</p>
    <ul className="mt-5 flex flex-wrap gap-2">
      {project.stack.map(tag => <li className="rounded-full bg-bg-2 px-3.5 py-1.5 text-[14px] text-fg-2" key={tag}>{tag}</li>)}
    </ul>
  </article>;
}
