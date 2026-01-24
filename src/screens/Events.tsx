import { useState } from 'react'
import GradientBackground from '@components/GradientBackground'
import Header from '@components/Header'
import EventItem from '@components/EventItem'
import { events } from '@data/events'

export default function Events() {
  const [view, setView] = useState<'list' | 'grid'>('list')
  const formatDate = (d: string) => {
    const date = new Date(d)
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
  }
  return (
    <GradientBackground>
      <div className="absolute top-4 inset-x-0">
        <Header />
      </div>
      <div className="px-6 py-24 max-w-5xl mx-auto">
        <div className="mb-6 text-left">
          <h1 className="text-white text-2xl font-semibold">Tech events</h1>
          <p className="text-white/80 mt-2">I attend technology conferences and meetups. You can see me at these upcoming events.</p>
        </div>
        <div className="flex items-center justify-end mb-6">
          <div className="inline-flex bg-black/20 border border-white/10 rounded-none">
            <button
              className={`px-3 py-2 text-sm ${view === 'list' ? 'text-white' : 'text-white/70'}`}
              onClick={() => setView('list')}
            >
              List
            </button>
            <button
              className={`px-3 py-2 text-sm ${view === 'grid' ? 'text-white' : 'text-white/70'}`}
              onClick={() => setView('grid')}
            >
              Grid
            </button>
          </div>
        </div>

        {view === 'list' ? (
          <div>
            {events.map((e) => (
              <EventItem key={e.id} name={e.name} date={e.date} place={e.place} image={e.image} link={e.link} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {events.map((e) => (
              <div key={e.id} className="group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={e.image} alt={e.name} className="w-full h-full object-cover rounded-none" loading="lazy" />
                </div>
                <div className="mt-2">
                  <div className="text-white text-sm font-medium">{e.name}</div>
                  <div className="text-white/70 text-sm">{formatDate(e.date)} • {e.place}</div>
                  {e.link ? (
                    <a href={e.link} target="_blank" rel="noreferrer" className="mt-5 inline-block text-white text-sm font-medium hover:text-white/80 underline underline-offset-4">
                      Event site
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </GradientBackground>
  )
}
