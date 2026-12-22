import SectionHeading from './SectionHeading.jsx';

const accents = ['bg-sun', 'bg-sky', 'bg-rose', 'bg-leaf'];

export default function SkillsSection({ skills }) {
  return <section className="mx-auto max-w-[1440px] px-[5vw] py-16 lg:py-24" id="skills">
    <SectionHeading title="My toolbox." subtitle="What I reach for to get things built."/>
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group, i) => <div className="rounded-2xl border border-line p-7" key={group.label}>
        <h3 className="flex items-center gap-3 text-[17px] font-medium text-fg"><span className={`size-3 rounded-full ${accents[i % accents.length]}`}/>{group.label}</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {group.items.map(skill => <li className="rounded-full bg-bg-2 px-3.5 py-1.5 text-[14px] text-fg-2" key={skill}>{skill}</li>)}
        </ul>
      </div>)}
    </div>
  </section>;
}
