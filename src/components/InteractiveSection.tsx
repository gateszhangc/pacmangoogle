"use client"

import { Button } from '@/components/ui/button'

export default function InteractiveSection() {
  const scrollToGame = () => {
    document.getElementById('game-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-6 text-pacman-yellow">Ready to Play?</h2>
      <p className="text-xl mb-8 text-gray-300">
        Join thousands of Pacman Google players today!
      </p>
      <Button
        size="lg"
        variant="pacman"
        className="text-lg px-8 py-4 animate-pulse"
        onClick={scrollToGame}
      >
        🎮 Play Pacman Google Now
      </Button>
      <p className="mt-4 text-sm text-gray-400">
        No download required • Instant play • Free forever
      </p>
    </section>
  )
}