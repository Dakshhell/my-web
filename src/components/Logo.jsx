import { X } from 'lucide-react'

export default function Logo({ className = '' }) {
  return (
    <div
      className={`flex items-center gap-2 cursor-pointer ${className}`}
      style={{ letterSpacing: '-0.05em' }}
    >
      <div className="flex items-center justify-center w-6 h-6 rounded bg-white text-black text-[10px] font-bold">
        X
      </div>
      <span className="font-display font-bold text-xl tracking-tight">BEAST<span className="gold-text">X</span></span>
    </div>
  )
}
