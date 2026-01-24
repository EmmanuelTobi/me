import { motion } from 'framer-motion'

type Props = {
  title: string
  image: string
  description: string
  tools: string[]
  link?: string
}

export default function ProjectItem({ title, image, description, tools, link }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="py-6 border-b border-white/10 last:border-none"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-3">
          <img src={image} alt={title} className="w-20 h-18 object-cover rounded-none" loading="lazy" />
        </div>
        <div className="md:col-span-8 text-left">
          <h3 className="text-white text-lg font-semibold">{title}</h3>
          <p className="text-white/80 mt-2">{description}</p>
          <ul className="list-disc list-inside text-white/70 mt-3 space-y-1">
            {tools.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-white text-sm font-medium hover:text-white/80 underline underline-offset-4"
            >
              visit
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}