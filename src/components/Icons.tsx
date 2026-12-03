import type { ReactNode } from 'react'

export function Icon({ children, size = 24 }: { children: ReactNode; size?: number }) {
  return <span className="icon" style={{ width: size, height: size }} aria-hidden="true">{children}</span>
}

export const icons = {
  english: <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>,
  math: <svg viewBox="0 0 24 24"><path d="M5 6h14M5 12h14M5 18h14M8 3v18M16 3v18"/></svg>,
  ielts: <svg viewBox="0 0 24 24"><path d="M5 19V5h14v14zM8 16l3-3 2 2 4-5"/></svg>,
  sat: <svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zM5 12v5l7 4 7-4v-5"/></svg>,
  ai: <svg viewBox="0 0 24 24"><path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3zM19 17l.9 2.1L22 20l-2.1.9L19 23l-.9-2.1L16 20l2.1-.9L19 17z"/></svg>,
  plan: <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM8 3v4M16 3v4M4 9h16"/></svg>,
  track: <svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>,
  adapt: <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg>,
  arrow: <svg viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg>,
  check: <svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7"/></svg>,
  menu: <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
  close: <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>,
}
