type ToneSliderProps = {
  value: number
  onChange: (v: number) => void
}

import './tone-slider.css'

export default function ToneSlider({ value, onChange }: ToneSliderProps) {
  return (
    <div className="mt-10 px-6">
      <div className="relative">
        <input
          aria-label="Tone"
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="tone-range"
        />
        <div className="flex justify-between text-xs text-white/40 mt-2">
          <span>Less</span>
          <span>More</span>
        </div>
      </div>
    </div>
  )
}