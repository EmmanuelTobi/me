import { FiArrowUpRight } from 'react-icons/fi'

type Props = {
  title: string
  description: string
  tools: string[]
  link?: string
}

export default function ProjectItem({ title, description, tools, link }: Props) {
  const content = (
    <div className="flex items-baseline justify-between gap-4 py-4 border-b border-white/10">
      <div className="min-w-0 text-left">
        <h3 className="text-white font-medium">{title}</h3>
        <p className="text-white/70 text-sm mt-1">{description}</p>
        <p className="text-white/50 text-xs mt-1">{tools.join(' · ')}</p>
      </div>
      {link ? <FiArrowUpRight className="shrink-0 text-white/60 group-hover:text-white" /> : null}
    </div>
  )

  return link ? (
    <a href={link} target="_blank" rel="noreferrer" className="group block">
      {content}
    </a>
  ) : (
    content
  )
}
