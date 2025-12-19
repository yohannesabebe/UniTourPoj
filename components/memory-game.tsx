"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

const EMOJI_PAIRS = ["🎮", "🎨", "🎭", "🎪", "🎯", "🎲", "🎸", "🎺"]

interface Card {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [firstFlipped, setFirstFlipped] = useState<number | null>(null)
  const [secondFlipped, setSecondFlipped] = useState<number | null>(null)
  const [gameWon, setGameWon] = useState(false)

  // Initialize the game
  useEffect(() => {
    initializeGame()
  }, [])

  // Check for matches
  useEffect(() => {
    if (firstFlipped !== null && secondFlipped !== null) {
      const timer = setTimeout(() => {
        if (cards[firstFlipped].emoji === cards[secondFlipped].emoji) {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstFlipped || idx === secondFlipped ? { ...card, isMatched: true } : card,
            ),
          )
          setMatches((m) => m + 1)
        } else {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstFlipped || idx === secondFlipped ? { ...card, isFlipped: false } : card,
            ),
          )
        }
        setMoves((m) => m + 1)
        setFirstFlipped(null)
        setSecondFlipped(null)
      }, 800)

      return () => clearTimeout(timer)
    }
  }, [firstFlipped, secondFlipped, cards])

  // Check for win
  useEffect(() => {
    if (cards.length > 0 && matches === EMOJI_PAIRS.length) {
      setGameWon(true)
    }
  }, [matches, cards.length])

  const initializeGame = () => {
    const gameCards = [...EMOJI_PAIRS, ...EMOJI_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, idx) => ({
        id: idx,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))
    setCards(gameCards)
    setMoves(0)
    setMatches(0)
    setFirstFlipped(null)
    setSecondFlipped(null)
    setGameWon(false)
  }

  const handleCardClick = (idx: number) => {
    if (cards[idx].isFlipped || cards[idx].isMatched || firstFlipped === idx || gameWon) return

    const newCards = [...cards]
    newCards[idx].isFlipped = true
    setCards(newCards)

    if (firstFlipped === null) {
      setFirstFlipped(idx)
    } else if (secondFlipped === null) {
      setSecondFlipped(idx)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Memory Match
          </h1>
          <p className="text-gray-600 text-lg">Find all the matching pairs!</p>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8 text-center">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <p className="text-gray-600 text-sm font-medium">Moves</p>
            <p className="text-3xl font-bold text-purple-600">{moves}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <p className="text-gray-600 text-sm font-medium">Matches</p>
            <p className="text-3xl font-bold text-pink-600">
              {matches}/{EMOJI_PAIRS.length}
            </p>
          </div>
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-4 gap-3 mb-8 bg-white rounded-3xl p-6 shadow-2xl">
          {cards.map((card, idx) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(idx)}
              className={`aspect-square rounded-xl font-bold text-4xl transition-all duration-200 shadow-lg hover:shadow-xl transform ${
                card.isFlipped || card.isMatched
                  ? "bg-gradient-to-br from-purple-400 to-pink-400 scale-100"
                  : "bg-gradient-to-br from-blue-400 to-purple-400 hover:scale-105 cursor-pointer"
              } ${card.isMatched ? "ring-2 ring-yellow-300 scale-110" : ""}`}
              disabled={gameWon}
            >
              {card.isFlipped || card.isMatched ? card.emoji : "?"}
            </button>
          ))}
        </div>

        {/* Win Message */}
        {gameWon && (
          <div className="text-center mb-6">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-6 shadow-xl mb-4">
              <p className="text-white text-2xl font-bold animate-bounce">🎉 You Won! 🎉</p>
              <p className="text-white text-lg mt-2">Completed in {moves} moves</p>
            </div>
          </div>
        )}

        {/* Reset Button */}
        <div className="flex justify-center">
          <Button
            onClick={initializeGame}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
          >
            {gameWon ? "Play Again" : "Reset Game"}
          </Button>
        </div>
      </div>
    </div>
  )
}
