import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    const cardClass = `w-20 h-20 flex items-center justify-center text-3xl rounded-xl cursor-pointer select-none transition-all duration-300 transform
        ${isOpen ? 'bg-white shadow-md scale-100' : 'bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg hover:scale-105 hover:shadow-xl'}
        ${isMatched ? 'opacity-70 ring-2 ring-green-400' : ''}`;

    return (
        <div className="card-container w-20 h-20" onClick={handleClick}>
            <div className={`card-inner ${isOpen ? "flipped" : ""}`}>

                {/* belakang kartu */}
                <div className={`card-back ${cardClass}`}>
                    <FaQuestion className="text-white/60 text-xl" />
                </div>

                {/* depan kartu */}
                <div className="card-front bg-white flex items-center justify-center rounded-xl shadow-md">
                    <span className="animate-bounce-once">
                        <IconComponent style={{ color: card.color }} />
                    </span>
                </div>

            </div>
        </div>
    );
}

export default Card;