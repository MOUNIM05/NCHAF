import {ArrowUpRight} from 'lucide-react'

export function SectionHead({index, label, children, description}) {
  return <div className="section-head" data-reveal>
    <div><span className="eyebrow"><span className="index">{index}</span> {label}</span><h2>{children}</h2></div>
    {description && <p>{description}</p>}
  </div>
}

export function ArrowLink({href, children, primary = false, ...props}) {
  return <a className={`action-link ${primary ? 'primary' : ''}`} href={href} {...props}>
    <span>{children}</span><ArrowUpRight size={17}/>
  </a>
}
