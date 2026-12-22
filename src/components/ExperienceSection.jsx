import { ArrowLeftRight, Boxes, Briefcase, FileCode2 } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const icons = { boxes: Boxes, migrate: ArrowLeftRight, code: FileCode2 };
const tones = {
  sun: 'bg-sun text-ink',
  sky: 'bg-sky text-white',
  rose: 'bg-rose text-white',
};

export default function ExperienceSection({ journey }) {
  const current = journey.roles.length - 1;

  return <section className="bg-bg-2 py-20 lg:py-28" id="experience">
    <div className="mx-auto max-w-[1440px] px-[5vw]">
      <SectionHeading title="Where I’ve been." subtitle="From intern to SDE 2, two and a half years at Comcast."/>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <article className="rounded-2xl bg-bg p-8 lg:p-10">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-xl bg-fg text-bg"><Briefcase size={24}/></span>
            <div>
              <h3 className="text-[22px] font-medium text-fg">{journey.company}</h3>
              <p className="text-[15px] text-fg-2">{journey.location} · {journey.dates}</p>
            </div>
          </div>
          <p className="mt-6 text-[17px] leading-[1.6] text-fg-2">{journey.summary}</p>

          <h4 className="mt-10 text-[15px] font-medium text-fg">Growth path</h4>
          <ol className="mt-5">
            {journey.roles.map((role, i) => <li className="relative flex gap-5 pb-7 last:pb-0" key={role.title}>
              {i < current && <span className="absolute bottom-0 left-[11px] top-7 w-0.5 bg-line" aria-hidden="true"/>}
              <span className={`relative mt-0.5 size-6 shrink-0 rounded-full border-4 ${i === current ? 'border-sun/40 bg-sun' : 'border-bg-2 bg-bg-3'}`} aria-hidden="true"/>
              <div>
                <span className="block text-[17px] font-medium text-fg">{role.title}</span>
                <span className="text-[15px] text-fg-2">{role.dates}</span>
              </div>
            </li>)}
          </ol>
        </article>

        <div className="flex flex-col gap-6">
          <h3 className="sr-only">Highlights</h3>
          {journey.highlights.map(item => {
            const Icon = icons[item.icon];
            return <article className="group flex flex-1 gap-6 rounded-2xl bg-bg p-8 transition-transform duration-300 hover:-translate-y-1 lg:p-9" key={item.title}>
              <span className={`grid size-12 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 ${tones[item.tone]}`}><Icon size={22}/></span>
              <div>
                <h4 className="text-[20px] font-medium text-fg">{item.title}</h4>
                <p className="mt-2 text-[16px] leading-[1.6] text-fg-2">{item.text}</p>
              </div>
            </article>;
          })}
        </div>
      </div>
    </div>
  </section>;
}
