import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import HeroIllustration from './HeroIllustration.jsx';

export default function HeroSection({ profile }) {
  return <section className="mx-auto max-w-[1440px] px-[5vw] pb-16 pt-8 lg:pb-24 lg:pt-12" id="home">
    <div className="grid items-center gap-12 lg:min-h-[calc(100svh-240px)] lg:grid-cols-2 lg:gap-16">
      <div className="order-2 lg:order-1">
        <span className="inline-flex items-center gap-2 rounded-full bg-bg-2 px-4 py-2 text-[14px] text-fg-2">
          <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-[#30c85e] opacity-60 motion-reduce:hidden"/><span className="relative inline-flex size-2.5 rounded-full bg-[#30c85e]"/></span>
          Open to new opportunities
        </span>
        <h1 className="mt-6 text-[clamp(38px,5vw,64px)] font-medium leading-[1.12] tracking-[-0.01em] text-fg">
          Hi, I’m Smruthi. I build interfaces that make <span className="relative isolate whitespace-nowrap"><span className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.32em] rounded-sm bg-sun/80 dark:bg-honey/60"/>complex</span> things feel simple.
        </h1>
        <p className="mt-6 max-w-[560px] text-[clamp(18px,1.6vw,22px)] leading-[1.5] text-fg-2">
          Software engineer working across frontend and applied AI. Previously at Comcast, now pursuing an M.S. in Computer Science.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a className="inline-flex h-14 items-center gap-3 rounded-full bg-fg px-8 text-[17px] font-medium text-bg transition-opacity hover:opacity-85" href="#work">See my work <ArrowRight size={18}/></a>
          <a className="inline-flex h-14 items-center rounded-full border-2 border-line px-8 text-[17px] font-medium text-fg transition-colors hover:border-fg" href="#contact">Get in touch</a>
        </div>
        <p className="mt-8 inline-flex items-center gap-2 text-[15px] text-fg-2"><MapPin size={16}/> {profile.location}</p>
      </div>

      <div className="order-1 mx-auto w-full max-w-[600px] lg:order-2">
        <HeroIllustration/>
      </div>
    </div>

    <a className="group mt-12 hidden items-center gap-4 text-[17px] text-fg-2 hover:text-fg lg:inline-flex" href="#highlights">
      <span className="grid size-14 place-items-center rounded-full border-2 border-line transition-all group-hover:border-fg group-hover:translate-y-1"><ArrowDown size={20}/></span>
      Scroll down
    </a>
  </section>;
}
