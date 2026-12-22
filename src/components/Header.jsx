import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = [['Projects', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact']];

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* storage unavailable */ }
  }, [dark]);

  return <button
    className="grid size-11 place-items-center rounded-full border-2 border-line text-fg transition-colors hover:border-fg focus-visible:border-fg focus-visible:outline-none"
    onClick={() => setDark(!dark)}
    aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
  >
    {dark ? <Sun size={18}/> : <Moon size={18}/>}
  </button>;
}

export default function Header({ name }) {
  const [open, setOpen] = useState(false);

  return <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md">
    <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-[5vw]">
      <a className="group flex items-center gap-3" href="#home" aria-label={`${name}, home`}>
        <span className="grid size-10 place-items-center rounded-full bg-sun text-[15px] font-semibold text-ink transition-transform group-hover:-rotate-12">SS</span>
        <span className="hidden text-[17px] font-medium text-fg sm:block">{name}</span>
      </a>

      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-y border-line bg-bg px-[5vw] py-4 lg:static lg:flex lg:flex-row lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0`} aria-label="Main navigation">
        {links.map(([label, href]) => <a
          className="rounded-full px-4 py-2.5 text-[17px] text-fg-2 transition-colors hover:bg-bg-2 hover:text-fg"
          key={href} href={href} onClick={() => setOpen(false)}
        >{label}</a>)}
      </nav>

      <div className="flex items-center gap-3">
        <ThemeToggle/>
        <button className="grid size-11 place-items-center rounded-full border-2 border-line text-fg lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18}/> : <Menu size={18}/>}
        </button>
      </div>
    </div>
  </header>;
}
