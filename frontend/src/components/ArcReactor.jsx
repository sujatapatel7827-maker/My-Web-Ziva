import React from 'react';
import { motion } from 'framer-motion';

const ArcReactor = ({ listening, theme = 'cyan' }) => {
    // We will use CSS hue-rotate to make it constantly shift colors slightly
    // independent of the main theme, giving it that "alive" look

    const getColorClass = (base) => {
        if (theme === 'purple') return base.replace('cyan', 'purple');
        if (theme === 'emerald') return base.replace('cyan', 'emerald');
        if (theme === 'orange') return base.replace('cyan', 'orange');
        return base;
    };

    return (
        <div className="relative w-80 h-80 flex items-center justify-center">
            {/* Outer Ring - Dynamic Hue Rotate */}
            <motion.div
                className={`absolute w-full h-full border-4 ${getColorClass('border-cyan-500')} rounded-full opacity-50`}
                animate={{ rotate: 360, scale: [1, 1.05, 1], filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
                transition={{
                    rotate: { duration: 4, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity },
                    filter: { duration: 5, repeat: Infinity }
                }}
            />

            {/* Middle Ring - Rotating Opposite */}
            <motion.div
                className={`absolute w-64 h-64 border-b-4 border-t-4 ${getColorClass('border-cyan-400')} rounded-full`}
                animate={{ rotate: -360, filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
                transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    filter: { duration: 5, repeat: Infinity, delay: 0.5 }
                }}
            />

            {/* Inner Ring - Dashed */}
            <motion.div
                className={`absolute w-48 h-48 border-2 ${getColorClass('border-cyan-300')} rounded-full border-dashed`}
                animate={{ rotate: 180, filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
                transition={{
                    rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                    filter: { duration: 5, repeat: Infinity, delay: 1 }
                }}
            />

            {/* Inner Rotating Square */}
            <motion.div
                className={`absolute w-36 h-36 border ${getColorClass('border-cyan-500')} opacity-30`}
                animate={{ rotate: -180, borderRadius: ["0%", "50%", "0%"] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />

            {/* Shape Shifting Core - Polygon to Circle */}
            <motion.div
                className={`absolute w-40 h-40 border-2 ${getColorClass('border-cyan-200')} opacity-60`}
                animate={{
                    rotate: [0, 90, 180, 270, 360],
                    borderRadius: ["50%", "0%", "50%", "20%", "50%"],
                    scale: [1, 0.8, 1, 1.1, 1],
                    filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"]
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            {/* Rotating Light Beam Effect */}
            <motion.div
                className={`absolute w-72 h-72 rounded-full opacity-40 blur-xl`}
                style={{
                    background: `conic-gradient(from 0deg, transparent, ${theme === 'cyan' ? '#22d3ee' : theme === 'purple' ? '#c084fc' : theme === 'emerald' ? '#34d399' : '#fb923c'}, transparent)`
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />

            {/* Core Glow - Stronger */}
            <motion.div
                className={`w-32 h-32 ${getColorClass('bg-cyan-400')} rounded-full blur-2xl opacity-40 ${listening ? 'animate-pulse scale-150' : ''}`}
                animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"] }}
                transition={{ duration: 5, repeat: Infinity }}
            />

            {/* Central Text/Icon */}
            <div className={`absolute z-10 ${getColorClass('text-cyan-100')} font-bold text-2xl tracking-[0.2em] deps-shadow-[0_0_15px_currentColor]`}>
                Ziva
            </div>
        </div>
    );
};

export default ArcReactor;
