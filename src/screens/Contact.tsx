import { useState } from 'react'
import { motion } from 'framer-motion'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiPhone } from 'react-icons/fi'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const subject = `Message from ${name || 'someone'}`
    const body = `${message}\n\nFrom: ${name} <${email}>`
    const mailto = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  return (
    <GradientBackground>
      <div className="absolute top-4 inset-x-0">
        <Header />
      </div>
      <div className="px-6 py-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="border border-white/15 rounded-none p-6 bg-black/20"
          >
            <h2 className="text-white text-xl font-semibold">Send a message</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-white/80 text-sm mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-none bg-black/30 border border-white/20 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/30"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-none bg-black/30 border border-white/20 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/30"
                  required
                />
              </div>
              <div>
                <label className="block text-white/80 text-sm mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full h-32 rounded-none bg-black/30 border border-white/20 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/30"
                  required
                />
              </div>
            </div>
            <button type="submit" className="mt-5 inline-flex items-center bg-white text-black px-4 py-2 rounded-none hover:bg-white/90">
              Send
            </button>
          </motion.form>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h2 className="text-white text-xl font-semibold">Let&apos;s collaborate</h2>
            <p className="text-white/80 mt-2">I love working on colorful, accessible interfaces and smooth interactions. If you have an idea or a project, let&apos;s talk.</p>
            <div className="mt-4 flex items-center gap-3">
              <a href="mailto:hello@example.com" className="text-white/80 hover:text-white" aria-label="Email"><FiMail size={22} /></a>
              <a href="https://github.com/yourhandle" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white" aria-label="GitHub"><FiGithub size={22} /></a>
              <a href="https://www.linkedin.com/in/yourhandle" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white" aria-label="LinkedIn"><FiLinkedin size={22} /></a>
              <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer" className="text-white/80 hover:text-white" aria-label="Twitter"><FiTwitter size={22} /></a>
            </div>
            <div className="mt-8 space-y-6">
              <a className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <FiPhone />
              </a>
            </div>
            <div className="mt-2 space-y-6">
              <a href="tel:+2349030283411" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                Nigeria: +234 9030283411
              </a>
            </div>
            <div className="mt-2 space-y-6">
              <a href="tel:+4368120130413" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                Austria: +43 681 20130413
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </GradientBackground>
  )
}