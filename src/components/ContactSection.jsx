import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

function PaperPlane() {
  return <svg viewBox="0 0 320 240" className="h-auto w-full max-w-[360px]" aria-hidden="true">
    <path d="M30 200 C90 190 120 150 160 150 C200 150 190 190 230 170" fill="none" stroke="#1f2028" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" opacity=".5"/>
    <g className="float">
      <path d="M220 40 L300 70 L230 150 Z" fill="#fff"/>
      <path d="M220 40 L300 70 L210 110 Z" fill="#f7f7f7"/>
      <path d="M210 110 L230 150 L236 104 Z" fill="#dde0e4"/>
      <path d="M220 40 L300 70 L230 150 Z M210 110 L300 70" fill="none" stroke="#1f2028" strokeWidth="3" strokeLinejoin="round"/>
    </g>
    <circle cx="60" cy="60" r="14" fill="#855b1a" opacity=".25"/>
    <circle cx="110" cy="100" r="6" fill="#855b1a" opacity=".35"/>
  </svg>;
}

export default function ContactSection({ profile }) {
  const secondary = 'inline-flex h-14 items-center gap-2 rounded-full border-2 border-ink/20 px-6 text-[17px] font-medium text-ink transition-colors hover:border-ink';

  return <section className="mx-auto max-w-[1440px] px-[5vw] py-16 lg:py-24" id="contact">
    <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-sun px-8 py-14 text-ink sm:px-12 lg:grid-cols-[1.4fr_1fr] lg:px-16 lg:py-20">
      <div>
        <h2 className="text-[clamp(30px,4vw,48px)] font-medium leading-[1.15]">Have a project in mind, or just want to say hi?</h2>
        <p className="mt-5 max-w-[560px] text-[18px] leading-[1.6] text-ink/75">I’m open to software engineering roles and interesting collaborations. My inbox is always open — I’ll get back to you soon.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a className="inline-flex h-14 items-center gap-3 rounded-full bg-ink px-8 text-[17px] font-medium text-white transition-opacity hover:opacity-85" href={`mailto:${profile.email}`}><Mail size={18}/> Email me</a>
          <a className={secondary} href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a>
          <a className={secondary} href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a>
        </div>
      </div>
      <div className="hidden justify-center lg:flex"><PaperPlane/></div>
    </div>
  </section>;
}
