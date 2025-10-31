"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Position {
  x: number
  y: number
}

const MAZE_SIZE = 19
const INITIAL_MAZE = [
  "###################",
  "#........#........#",
  "#.##.###.#.###.##.#",
  "#o.................#",
  "#.##.#.#####.#.##.#",
  "#....#...#...#....#",
  "####.###.#.###.####",
  "   #.#       #.#   ",
  "####.#.#####.#.####",
  "#........#........#",
  "#.##.###.#.###.##.#",
  "#o..#.....#.....o#",
  "###.#.#.#####.#.#.###",
  "#.....#...#...#.....#",
  "#.#######.#.#######.#",
  "#.................#",
  "#.##.###.#.###.##.#",
  "#........#........#",
  "###################"
]

export default function PacmanGame() {
  const [pacmanPos, setPacmanPos] = useState<Position>({ x: 9, y: 15 })
  const [ghosts, setGhosts] = useState<Position[]>([
    { x: 9, y: 9 },
    { x: 8, y: 9 },
    { x: 10, y: 9 },
    { x: 9, y: 8 }
  ])
  const [score, setScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [maze, setMaze] = useState(INITIAL_MAZE.map(row => row.split('')))
  const [direction, setDirection] = useState<'up' | 'down' | 'left' | 'right'>('right')

  const movePacman = (newDirection: 'up' | 'down' | 'left' | 'right') => {
    if (!gameStarted || gameOver) return

    setDirection(newDirection)
    setPacmanPos(prev => {
      let newX = prev.x
      let newY = prev.y

      switch (newDirection) {
        case 'up':
          newY = Math.max(0, prev.y - 1)
          break
        case 'down':
          newY = Math.min(MAZE_SIZE - 1, prev.y + 1)
          break
        case 'left':
          newX = Math.max(0, prev.x - 1)
          break
        case 'right':
          newX = Math.min(MAZE_SIZE - 1, prev.x + 1)
          break
      }

      if (maze[newY][newX] === '#') {
        return prev
      }

      if (maze[newY][newX] === '.' || maze[newY][newX] === 'o') {
        setMaze(prevMaze => {
          const newMaze = [...prevMaze]
          newMaze[newY][newX] = ' '
          return newMaze
        })
        setScore(prevScore => prevScore + (maze[newY][newX] === 'o' ? 50 : 10))
      }

      return { x: newX, y: newY }
    })
  }

  const moveGhosts = () => {
    if (!gameStarted || gameOver) return

    setGhosts(prevGhosts =>
      prevGhosts.map(ghost => {
        const directions = ['up', 'down', 'left', 'right'] as const
        const randomDirection = directions[Math.floor(Math.random() * directions.length)]

        let newX = ghost.x
        let newY = ghost.y

        switch (randomDirection) {
          case 'up':
            newY = Math.max(0, ghost.y - 1)
            break
          case 'down':
            newY = Math.min(MAZE_SIZE - 1, ghost.y + 1)
            break
          case 'left':
            newX = Math.max(0, ghost.x - 1)
            break
          case 'right':
            newX = Math.min(MAZE_SIZE - 1, ghost.x + 1)
            break
        }

        if (maze[newY][newX] === '#') {
          return ghost
        }

        return { x: newX, y: newY }
      })
    )
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          movePacman('up')
          break
        case 'ArrowDown':
        case 's':
          movePacman('down')
          break
        case 'ArrowLeft':
        case 'a':
          movePacman('left')
          break
        case 'ArrowRight':
        case 'd':
          movePacman('right')
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [gameStarted, gameOver, direction, maze])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const ghostInterval = setInterval(moveGhosts, 500)
    return () => clearInterval(ghostInterval)
  }, [gameStarted, gameOver, maze])

  useEffect(() => {
    if (!gameStarted || gameOver) return

    const collision = ghosts.some(ghost => ghost.x === pacmanPos.x && ghost.y === pacmanPos.y)
    if (collision) {
      setGameOver(true)
    }

    const dotsRemaining = maze.flat().filter(cell => cell === '.' || cell === 'o').length
    if (dotsRemaining === 0) {
      setGameOver(true)
    }
  }, [pacmanPos, ghosts, gameStarted, gameOver, maze])

  const startGame = () => {
    setGameStarted(true)
    setGameOver(false)
    setScore(0)
    setPacmanPos({ x: 9, y: 15 })
    setGhosts([
      { x: 9, y: 9 },
      { x: 8, y: 9 },
      { x: 10, y: 9 },
      { x: 9, y: 8 }
    ])
    setMaze(INITIAL_MAZE.map(row => row.split('')))
  }

  const getPacmanRotation = () => {
    switch (direction) {
      case 'up': return 'rotate-[-90deg]'
      case 'down': return 'rotate-90'
      case 'left': return 'rotate-180'
      case 'right': return 'rotate-0'
      default: return 'rotate-0'
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-2xl font-bold text-pacman-yellow">
          🟡 Pacman Google Challenge
        </CardTitle>
        <CardDescription className="text-center">
          Use arrow keys or WASD to control Pacman. Eat all dots while avoiding ghosts!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <div className="text-lg font-semibold">Score: {score}</div>
          <Button
            onClick={startGame}
            variant="pacman"
            className="animate-pulse"
          >
            {gameStarted ? 'Restart Game' : 'Start Game'}
          </Button>
        </div>

        {gameOver && (
          <div className="text-center mb-4 p-4 bg-red-100 rounded-lg">
            <p className="text-xl font-bold text-red-600">
              {maze.flat().filter(cell => cell === '.' || cell === 'o').length === 0
                ? '🎉 You Win!'
                : '💀 Game Over!'
              }
            </p>
            <p className="text-lg mt-2">Final Score: {score}</p>
          </div>
        )}

        <div className="pacman-game p-4">
          <div className="pacman-maze">
            {maze.map((row, y) => (
              row.map((cell, x) => (
                <div key={`${x}-${y}`} className="pacman-cell">
                  {cell === '#' && <div className="wall w-full h-full" />}
                  {cell === '.' && <div className="dot" />}
                  {cell === 'o' && <div className="power-pellet" />}
                  {pacmanPos.x === x && pacmanPos.y === y && (
                    <div className={`text-2xl transform ${getPacmanRotation()} transition-transform duration-200 animate-pacman-chomp`}>
                      🟡
                    </div>
                  )}
                  {ghosts.some(ghost => ghost.x === x && ghost.y === y) && (
                    <div className="text-xl animate-ghost-float">
                      {ghosts.findIndex(ghost => ghost.x === x && ghost.y === y) === 0 && '👻'}
                      {ghosts.findIndex(ghost => ghost.x === x && ghost.y === y) === 1 && '👾'}
                      {ghosts.findIndex(ghost => ghost.x === x && ghost.y === y) === 2 && '👹'}
                      {ghosts.findIndex(ghost => ghost.x === x && ghost.y === y) === 3 && '👺'}
                    </div>
                  )}
                </div>
              ))
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div />
          <Button
            onClick={() => movePacman('up')}
            variant="outline"
            size="sm"
            disabled={!gameStarted || gameOver}
          >
            ↑
          </Button>
          <div />
          <Button
            onClick={() => movePacman('left')}
            variant="outline"
            size="sm"
            disabled={!gameStarted || gameOver}
          >
            ←
          </Button>
          <Button
            onClick={() => movePacman('down')}
            variant="outline"
            size="sm"
            disabled={!gameStarted || gameOver}
          >
            ↓
          </Button>
          <Button
            onClick={() => movePacman('right')}
            variant="outline"
            size="sm"
            disabled={!gameStarted || gameOver}
          >
            →
          </Button>
        </div>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          <p>Play Pacman and find your way to Google!</p>
          <p className="mt-1">Keywords: Pacman Google, Pacman Game, Google Pacman</p>
        </div>
      </CardContent>
    </Card>
  )
}