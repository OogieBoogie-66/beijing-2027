import { Check, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export function dismissSheet(sheet: HTMLDialogElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sheet.close()
    return
  }
  if (sheet.dataset.closing) return
  sheet.dataset.closing = 'true'
  const exit = sheet.animate({ opacity: [1, 0], translate: ['0 0', '0 12px'] }, { duration: 150, easing: 'ease-in' })
  exit.onfinish = () => sheet.close()
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker">{children}</p>
}

export function PageHeading({ title, description }: { title: string; description?: string }) {
  return <header className="page-heading">
    <h1>{title}</h1>
    {description && <p>{description}</p>}
  </header>
}

export function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  return <div className="section-heading">
    <div><h2>{title}</h2></div>
    {action}
  </div>
}

export function Disclosure({ id, title, meta, children }: { id?: string; title: string; meta?: string; children: ReactNode }) {
  return <details id={id} className="disclosure">
    <summary><span>{title}{meta && <small>{meta}</small>}</span><ChevronDown size={17} aria-hidden="true" /></summary>
    <div className="disclosure-body">{children}</div>
  </details>
}

export function CheckRow({ checked, onChange, children, className = '' }: {
  checked: boolean; onChange: () => void; children: ReactNode; className?: string
}) {
  return <label className={`check-row ${checked ? 'is-checked' : ''} ${className}`}>
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span className="check-square" aria-hidden="true">{checked && <Check size={14} strokeWidth={2.4} />}</span>
    <span className="check-label">{children}</span>
  </label>
}
