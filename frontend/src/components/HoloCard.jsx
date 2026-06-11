import React from 'react';

const HoloCard = ({ title, children, className = '', theme }) => {
    // Default to cyan if no theme provided
    const borderColor = theme?.border || 'border-cyan-500';
    const textColor = theme?.text || 'text-cyan-400';
    const glowColor = theme?.text || 'text-cyan-400';

    return (
        <div className={`relative border ${borderColor}/30 bg-gray-900/80 backdrop-blur-sm p-3 rounded-lg overflow-hidden transition-colors duration-1000 ${className}`}>
            {/* Corner Accents - Smaller */}
            <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${borderColor}`}></div>
            <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${borderColor}`}></div>
            <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${borderColor}`}></div>
            <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${borderColor}`}></div>

            {/* Title */}
            {title && (
                <div className={`${textColor} text-[10px] tracking-widest mb-1 uppercase border-b ${borderColor}/20 pb-0.5`}>
                    {title}
                </div>
            )}

            {/* Content */}
            <div className={`${glowColor}/80 font-mono text-sm`}>
                {children}
            </div>
        </div>
    );
};

export default HoloCard;
