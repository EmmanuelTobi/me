import { motion } from 'framer-motion'
import type { ExperienceItemData } from '@data/experience'
import { experiencePage } from '@data/experience'

type Props = {
  item: ExperienceItemData
  /** Show highlights (full page) or keep it to one summary line (front page). */
  detailed?: boolean
}

export default function ExperienceItem({ item, detailed = false }: Props) {
  const meta = [item.location, item.type].filter(Boolean).join(' · ')

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="grid md:grid-cols-4 gap-2 md:gap-6 py-5 border-b border-white/10 text-left"
    >
      <p className="text-white/50 text-sm md:pt-0.5">
        {item.start} — {item.end ?? experiencePage.present}
      </p>
      <div className="md:col-span-3">
        <h3 className="text-white font-medium">
          {item.role}{' '}
          <span className="text-white/60">
            ·{' '}
            {item.companyUrl ? (
              <a href={item.companyUrl} target="_blank" rel="noreferrer" className="hover:text-white underline-offset-4 hover:underline">
                {item.company}
              </a>
            ) : (
              item.company
            )}
          </span>
        </h3>
        {meta ? <p className="text-white/50 text-xs mt-1">{meta}</p> : null}
        <p className="text-white/70 text-sm mt-2">{item.summary}</p>
        {detailed && item.highlights?.length ? (
          <ul className="list-disc list-inside text-white/70 text-sm mt-2 space-y-1">
            {item.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        ) : null}
        {item.tools?.length ? <p className="text-white/50 text-xs mt-2">{item.tools.join(' · ')}</p> : null}
      </div>
    </motion.article>
  )
}
