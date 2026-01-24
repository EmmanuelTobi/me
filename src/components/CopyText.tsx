import { motion } from 'framer-motion'

type CopyTextProps = {
  tone: number
}

export default function CopyText({ tone }: CopyTextProps) {
  const about =
    'Innovative and passionate mobile developer with 5+ years of experience building mobile products and 2+ years crafting backend services and APIs. Complex problem-solver with an analytical, driven mindset.'
  const dedication =
    'Dedicated to achieving demanding development objectives according to tight schedules while producing impeccable code.'
  const breadth =
    'Skilled across iOS, web front-end, backend, CI/CD, and server management—comfortable shipping features end to end.'
  const stats = [
    'Partnered with 15+ startups and product teams',
    'Shipped 50+ production releases',
    'Features used by 1M+ users',
  ]

  const isMore = tone >= 60
  const isMid = tone >= 40 && tone < 60
  const isLess = tone < 40

  return isLess ? (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center text-white/90 leading-relaxed"
    >
      Hello. I&apos;m <span className="text-white">Cosmical</span>. I build mobile and backend products.
    </motion.p>
  ) : isMid ? (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center text-white/90 leading-relaxed space-y-3"
    >
      <p>
        Hello. I&apos;m <span className="text-white">Cosmical</span>. {about}
      </p>
      <p>{breadth}</p>
      <p>
        Explore{' '}
        <a href="#projects" className="underline underline-offset-4">
          working products
        </a>{' '}
        and{' '}
        <a href="#contact" className="underline underline-offset-4">
          get in touch
        </a>
        .
      </p>
    </motion.div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center text-white/90 leading-relaxed space-y-3"
    >
      <p>
        Hello. I&apos;m <span className="text-white">Cosmical</span>. {about}
      </p>
      <p>{dedication}</p>
      <p>
        I collaborate with founders and teams to build{' '}
        <a href="#projects" className="underline underline-offset-4">
          working products
        </a>{' '}
        that people love, and I stay close to users and delivery pipelines to ensure quality.
      </p>
      <p>{breadth}</p>
      {isMore ? (
        <ul className="list-disc list-inside text-white/80 space-y-1 text-sm">
          {stats.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      ) : null}
      <p>
        If you&apos;re exploring ideas or looking to scale,{' '}
        <a href="#contact" className="underline underline-offset-4">
          let&apos;s talk
        </a>
        .
      </p>
    </motion.div>
  )
}
