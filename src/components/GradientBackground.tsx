import { PropsWithChildren } from 'react'

type GradientBackgroundProps = PropsWithChildren<{
  colors?: string[]
}>

export default function GradientBackground({ children }: GradientBackgroundProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-violet-900 to-rose-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_60%)]" />
      <div className="absolute -top-32 -left-24 w-[32rem] h-[32rem] rounded-full bg-fuchsia-700 opacity-40 blur-2xl" />
      <div className="absolute -bottom-40 -right-24 w-[32rem] h-[32rem] rounded-full bg-indigo-800 opacity-40 blur-2xl" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative min-h-screen">
        {children}
      </div>
    </div>
  )
}