import { FlaskConical, LayoutTemplate, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const icons = { layout: LayoutTemplate, sparkles: Sparkles, flask: FlaskConical };
const tones = {
  sun: 'bg-sun text-ink',
  sky: 'bg-sky text-white',
  rose: 'bg-rose text-white',
};

const facts = [
  ['Currently', 'M.S. Computer Science, UNC Charlotte'],
  ['Previously', 'Software Development Engineer 2, Comcast'],
  ['Focus', 'React, TypeScript, RAG & LLM tooling'],
];

export default function FocusSection({ focus }) {
  return <section className="mx-auto max-w-[1440px] px-[5vw] pb-16 pt-4 lg:pb-24 lg:pt-0" id="highlights">
    <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
      {facts.map(([label, value]) => <div className="bg-bg px-6 py-6 lg:px-8" key={label}>
        <dt className="text-[14px] text-fg-2">{label}</dt>
        <dd className="mt-1 text-[17px] font-medium text-fg">{value}</dd>
      </div>)}
    </dl>

    <div className="mt-24 lg:mt-32">
      <SectionHeading title="Here’s what I love working on." subtitle="From pixel-level details to prompts and pipelines."/>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {focus.map(item => {
          const Icon = icons[item.icon];
          return <article className="group rounded-2xl bg-bg-2 p-8 transition-transform duration-300 hover:-translate-y-1 lg:p-10" key={item.title}>
            <span className={`grid size-14 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 ${tones[item.tone]}`}><Icon size={24}/></span>
            <h3 className="mt-8 text-[22px] font-medium text-fg">{item.title}</h3>
            <p className="mt-3 text-[16px] leading-[1.6] text-fg-2">{item.text}</p>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
