const nav = [['Projects', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Toolbox', '#skills']];

export default function Footer({ profile }) {
  const linkClass = 'text-[16px] text-fg-2 transition-colors hover:text-fg';

  return <footer className="mx-auto max-w-[1440px] px-[5vw] pb-10 pt-8">
    <div className="grid gap-10 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
      <div>
        <a className="flex items-center gap-3" href="#home">
          <span className="grid size-10 place-items-center rounded-full bg-sun text-[15px] font-semibold text-ink">SS</span>
          <span className="text-[17px] font-medium text-fg">{profile.name}</span>
        </a>
        <p className="mt-4 max-w-[360px] text-[16px] leading-[1.6] text-fg-2">{profile.intro}</p>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-fg">Explore</h2>
        <ul className="mt-4 space-y-3">{nav.map(([label, href]) => <li key={href}><a className={linkClass} href={href}>{label}</a></li>)}</ul>
      </div>
      <div>
        <h2 className="text-[16px] font-medium text-fg">Elsewhere</h2>
        <ul className="mt-4 space-y-3">
          <li><a className={linkClass} href={`mailto:${profile.email}`}>Email</a></li>
          <li><a className={linkClass} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className={linkClass} href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
        </ul>
      </div>
    </div>
    <div className="mt-14 flex flex-col gap-2 text-[14px] text-fg-2 sm:flex-row sm:justify-between">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a className="hover:text-fg" href="#home">Back to top ↑</a>
    </div>
  </footer>;
}
