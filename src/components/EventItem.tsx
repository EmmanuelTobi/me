import { motion } from 'framer-motion'

type Props = {
  name: string
  date: string
  place: string
  image: string
  link?: string
}

function formatDate(d: string) {
  try {
    const date = new Date(d)
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return d
  }
}

export default function EventItem({ name, date, place, image, link }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="py-6 border-b border-white/10 last:border-none"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-3">
          <img
            src={image}
            alt={name}
            className="w-40 h-28 object-cover rounded-none"
            loading="lazy"
          />
        </div>
        <div className="md:col-span-9 text-left">
          <h3 className="text-white text-lg font-semibold">{name}</h3>
          <p className="text-white/80 mt-1">
            {formatDate(date)} • {place}
          </p>
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-white text-sm font-medium hover:text-white/80 underline underline-offset-4"
            >
              Event site
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}
