import React from 'react';
import { FaClock, FaMousePointer, FaCheck, FaSyncAlt, FaRedo } from 'react-icons/fa';

function ScoreBoard({ moves, matchedCount, totalPairs, onReset, time }) {
    const isGameComplete = matchedCount === totalPairs;

    return (
        <div className="text-center mb-6">
            { }
            <div className="flex justify-center gap-8 mb-4">

                {/* tambah waktu */}
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaClock className="text-indigo-300" /> Waktu
                    </p>
                    <p className="text-2xl font-bold text-white">
                        {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
                    </p>
                </div>

                {/* tambah waktu */}
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaMousePointer className="text-indigo-300" /> Percobaan
                    </p>
                    <p className="text-2xl font-bold text-white">{moves}</p>
                </div>

                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <p className="text-sm text-indigo-200 flex items-center justify-center gap-1">
                        <FaCheck className="text-indigo-300" /> Ditemukan
                    </p>
                    <p className="text-2xl font-bold text-white">
                        {matchedCount}/{totalPairs}
                    </p>
                </div>

            </div>

            {isGameComplete && (
                <p className="text-yellow-300 font-bold text-lg mb-2 animate-pulse">
                    🎉 Selamat! Kamu selesai dalam waktu {Math.floor(time / 60)}:
                    {String(time % 60).padStart(2, "0")} dengan {moves} percobaan!
                </p>
            )}

            {/* Tombol untuk mereset permainan */}
            <button
                onClick={onReset}
                className="px-6 py-2 bg-yellow-400 text-indigo-900 font-bold rounded-full hover:bg-yellow-300 transition-colors duration-200 shadow-lg flex items-center gap-2 mx-auto"
            >
                {isGameComplete ? <FaRedo /> : <FaSyncAlt />}
                {isGameComplete ? 'Main Lagi' : 'Acak Ulang'}
            </button>
        </div>
    );
}

export default ScoreBoard;