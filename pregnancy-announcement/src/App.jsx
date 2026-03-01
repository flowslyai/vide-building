import Hero from './components/Hero'
import Story from './components/Story'
import Reveal from './components/Reveal'

function App() {
  return (
    <main className="w-full min-h-screen bg-[var(--color-cream)] relative selection:bg-[var(--color-moss)] selection:text-white">
      {/* Global Noise Overlay */}
      <div className="noise-overlay pointer-events-none" />

      <Hero />
      <Story />
      <Reveal />
    </main>
  )
}

export default App
