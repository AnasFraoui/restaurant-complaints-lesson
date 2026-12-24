const colors = ['#4f46e5', '#3b82f6', '#10b981', '#f59e0b', '#ea6f52']

export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 70 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length], animationDelay: `${(i % 14) * 45}ms`, animationDuration: `${1.6 + (i % 5) * 0.25}s` }} />
      ))}
    </div>
  )
}
