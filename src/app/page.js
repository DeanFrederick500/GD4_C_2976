'use client';
import React, { useState, useEffect } from 'react';
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar } from 'react-icons/fa';

// tambah 2
const ICONS = [
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaLemon, color: '#eab308' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaStar, color: '#f97316' },
  { icon: FaAppleAlt, color: '#22c55e' },
  { icon: FaLemon, color: '#3b82f6' },
  { icon: FaHeart, color: '#a855f7' },
  { icon: FaStar, color: '#14b8a6' },
];
// tambah 2

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (level) => {

  let pairCount = 4;

  if (level === "medium") {
    pairCount = 6;
  }

  if (level === "hard") {
    pairCount = 8;
  }

  const selectedIcons = ICONS.slice(0, pairCount);

  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);

  return shuffleArray(paired);
};

export default function Home() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);

  // tambah 1
  const [difficulty, setDifficulty] = useState("easy");
  const [time, setTime] = useState(0);
  const isGameComplete = matchedCards.length === cards.length && cards.length > 0;
  // tambah 1

  //tambah 3
  useEffect(() => {
    setCards(createCards(difficulty));
  }, []);
  //tambah 3

  // logika timer
  useEffect(() => {
    if (isGameComplete) return;
    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [matchedCards, cards]);
  // logika timer

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleCardFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  // tambah 4
  const resetGame = () => {
    setCards(createCards(difficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
  };
  // tambah 4

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 p-4">
      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg flex items-center gap-3">
        <GiCardJoker className="text-yellow-300 text-4xl" />
        Memory Card
      </h1>


      {/* tambah lagi */}
      <div className="flex gap-3 mb-4">

        <button
          onClick={() => {
            setDifficulty("easy");
            setCards(createCards("easy"));
            setFlippedCards([]);
            setMatchedCards([]);
            setMoves(0);
            setTime(0);
          }}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:scale-105 transition"
        >
          Easy
        </button>

        <button
          onClick={() => {
            setDifficulty("medium");
            setCards(createCards("medium"));
            setFlippedCards([]);
            setMatchedCards([]);
            setMoves(0);
            setTime(0);
          }}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:scale-105 transition"
        >
          Medium
        </button>

        <button
          onClick={() => {
            setDifficulty("hard");
            setCards(createCards("hard"));
            setFlippedCards([]);
            setMatchedCards([]);
            setMoves(0);
            setTime(0);
          }}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:scale-105 transition"
        >
          Hard
        </button>

      </div>
      {/* tambah lagi */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={cards.length / 2}
        onReset={resetGame}
        //tambah 2
        time={time}
      //tambah 2
      />

      <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-2xl">
        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />
      </div>
    </div>
  );
}