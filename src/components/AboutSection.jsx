import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';

const statTones = {
  sun: 'bg-sun text-ink',
  sky: 'bg-[#e8f2ff] text-ink dark:bg-sky dark:text-white',
  rose: 'bg-[#f6e4df] text-ink dark:bg-rose dark:text-white',
  leaf: 'bg-[#e7f9ed] text-ink dark:bg-leaf dark:text-white',
};

export default function AboutSection({ education, stats }) {
  return <section className="mx-auto max-w-[1440px] px-[5vw] py-16 lg:py-24" id="about">
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
      <div className="grid grid-cols-2 gap-4 self-start sm:gap-6">
        {stats.map((stat, i) => <div className={`flex aspect-square flex-col justify-between rounded-2xl p-6 lg:p-8 ${statTones[stat.tone]} ${i % 2 ? 'translate-y-8' : ''}`} key={stat.label}>
          <span className="text-[clamp(32px,4vw,52px)] font-medium leading-none">{stat.value}</span>
          <span className="text-[15px] leading-snug opacity-80 lg:text-[16px]">{stat.label}</span>
        </div>)}
      </div>

      <div className="pt-8 lg:pt-0">
        <SectionHeading title="A little about me." subtitle="Curious, detail-minded, and happiest when shipping."/>
        <div className="mt-8 space-y-5 text-[18px] leading-[1.65] text-fg-2">
          <p>I’m a Charlotte-based software engineer pursuing an M.S. in Computer Science at UNC Charlotte. I’m drawn to clean interfaces and hard problems — ideally both at once.</p>
          <p>At Comcast, I helped build the tools customer service teams use every day: shipping reusable React components, leading a JavaScript-to-TypeScript migration, and making a legacy platform easier to use. Outside of work, I build practical AI tools that make information easier to find and trust.</p>
          <p>I care about the details — how a product reads, how it responds, and how simple it feels to use.</p>
        </div>

        <h3 className="mt-12 flex items-center gap-2 text-[15px] font-medium text-fg"><GraduationCap size={18}/> Education</h3>
        <ul className="mt-4 space-y-3">
          {education.map(item => <li className="flex flex-col gap-1 rounded-2xl border border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6" key={item.school}>
            <div>
              <span className="block text-[17px] font-medium text-fg">{item.degree}</span>
              <span className="text-[15px] text-fg-2">{item.school}</span>
            </div>
            <span className="shrink-0 text-[15px] text-fg-2">{item.detail}</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
