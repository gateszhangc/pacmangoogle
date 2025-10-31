import PacmanGame from '@/components/PacmanGame'
import InteractiveSection from '@/components/InteractiveSection'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-black text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-pulse">
            <span className="text-pacman-yellow">🟡</span> Pacman Google
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            The Ultimate <span className="text-pacman-yellow font-bold">Pacman Google</span> Experience
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Welcome to the best Pacman Google game online! Play the classic arcade game
            that millions search for on Google. Perfect your skills and compete for the highest score!
          </p>
        </section>

        {/* Game Section */}
        <section id="game-section" className="mb-12">
          <PacmanGame />
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
              <CardTitle className="text-pacman-yellow">🎮 Classic Gameplay</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300">
                Experience the authentic Pacman gameplay that made Google users fall in love with this classic arcade game.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
              <CardTitle className="text-pacman-yellow">🏆 High Score Challenge</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300">
                Compete for the highest score and prove you're the ultimate Pacman Google champion!
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
              <CardTitle className="text-pacman-yellow">📱 Mobile Friendly</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-300">
                Play Pacman Google on any device. Our game works perfectly on desktop, tablet, and mobile!
              </CardDescription>
            </CardContent>
          </Card>
        </section>

        {/* SEO Content Section */}
        <section className="bg-gray-900 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-pacman-yellow">Why Play Pacman Google?</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              <strong>Pacman Google</strong> is one of the most searched terms on Google, and for good reason!
              Our version brings you the classic arcade experience with modern optimizations perfect for online play.
            </p>
            <p>
              When you search for "Pacman Google" on Google, you're looking for the perfect blend of nostalgia and
              accessibility. That's exactly what we deliver - a free, no-download-required Pacman game that works
              directly in your browser.
            </p>
            <p>
              <strong>Features that make our Pacman Google game special:</strong>
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Instant play - No installation required</li>
              <li>Smooth controls optimized for both keyboard and touch</li>
              <li>Authentic maze layouts and ghost AI</li>
              <li>High score tracking to challenge yourself</li>
              <li>Perfect for quick gaming sessions during Google searches</li>
            </ul>
            <p>
              Whether you discovered Pacman through Google's doodle or you're a long-time fan,
              our <strong>Pacman Google</strong> game delivers the authentic experience you're looking for.
              Join thousands of players who search for Pacman on Google daily and find their way to our game!
            </p>
          </div>
        </section>

        {/* Instructions Section */}
        <section className="bg-gray-800 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-pacman-yellow">How to Play Pacman Google</h2>
          <div className="grid md:grid-cols-2 gap-8 text-gray-300">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">🎯 Objective</h3>
              <p className="mb-4">
                Navigate through the maze, eat all the dots while avoiding the ghosts.
                Collect power pellets to turn the tables on your ghostly enemies!
              </p>

              <h3 className="text-xl font-semibold mb-4 text-white">🎮 Controls</h3>
              <ul className="space-y-2">
                <li><strong>Arrow Keys:</strong> Move Pacman up, down, left, right</li>
                <li><strong>WASD Keys:</strong> Alternative movement controls</li>
                <li><strong>On-Screen Buttons:</strong> Perfect for mobile play</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-white">💡 Pro Tips</h3>
              <ul className="space-y-2">
                <li>• Learn ghost patterns to predict their movements</li>
                <li>• Save power pellets for when you're in trouble</li>
                <li>• Plan your route to maximize efficiency</li>
                <li>• Use corners to your advantage when escaping</li>
              </ul>

              <h3 className="text-xl font-semibold mb-4 mt-6 text-white">🏅 Scoring</h3>
              <ul className="space-y-2">
                <li>• Small Dot: 10 points</li>
                <li>• Power Pellet: 50 points</li>
                <li>• Eating Ghost: 200 points</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center text-pacman-yellow">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <Card className="bg-gray-900 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Is Pacman Google free to play?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Yes! Our Pacman Google game is completely free. No downloads, no registration, just instant fun!
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Can I play Pacman Google on mobile?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  Absolutely! Our game is fully optimized for mobile devices with touch controls and responsive design.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg">Why is this called Pacman Google?</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  We optimized our game specifically for users searching "Pacman Google" on Google.
                  It's the perfect blend of classic gameplay and modern web accessibility!
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <InteractiveSection />
      </div>
    </main>
  )
}