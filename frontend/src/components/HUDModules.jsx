import React from 'react';

export const BatteryBar = ({ color = 'cyan' }) => {
    const [level, setLevel] = React.useState(98);
    const textColor = `text-${color}-400`;
    const bgFill = `bg-${color}-400`;
    const bgBase = `bg-${color}-900/30`;
    const borderColor = `border-${color}-500/30`;

    React.useEffect(() => {
        const interval = setInterval(() => {
            setLevel(prev => {
                const change = Math.random() > 0.5 ? 1 : -1;
                const next = prev + change;
                return next > 100 ? 100 : next < 20 ? 20 : next;
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const bars = Math.floor(level / 5);

    return (
        <div className={`p-1 transition-colors duration-1000`}>
            <div className={`flex justify-between text-[10px] ${textColor} mb-1 font-bold tracking-widest`}>
                <span>PWR LEVEL</span>
                <span>{level}%</span>
            </div>
            <div className={`h-2 ${bgBase} w-full flex gap-0.5 border border-${color}-500/20 p-0.5 rounded`}>
                {[...Array(20)].map((_, i) => (
                    <div key={i} className={`h-full w-full rounded-[1px] transition-all duration-300 ${i < bars ? bgFill : 'bg-transparent'} ${i < bars ? 'opacity-100' : 'opacity-0'}`} />
                ))}
            </div>
        </div>
    );
};

export const LiveCPU = ({ color = 'cyan' }) => {
    const [usage, setUsage] = React.useState(45);
    const textColor = `text-${color}-400`;
    const bgFill = `bg-${color}-400`;
    const borderColor = `border-${color}-500`;

    React.useEffect(() => {
        const interval = setInterval(() => {
            setUsage(prev => {
                const change = Math.floor(Math.random() * 10) - 5;
                const next = prev + change;
                return next > 90 ? 90 : next < 10 ? 10 : next;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full">
            <div className="flex items-center gap-2 mb-1">
                <div className={`p-1.5 rounded-full border ${borderColor}`}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={textColor}
                    >
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                    </svg>
                </div>
                <div className={`text-xl font-bold ${textColor}`}>{usage}%</div>
            </div>
            <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div
                    className={`${bgFill} h-full transition-all duration-500 ease-out`}
                    style={{ width: `${usage}%` }}
                ></div>
            </div>
        </div>
    );
};

export const LiveNet = ({ color = 'cyan' }) => {
    const [stats, setStats] = React.useState({ ping: 24, upload: 12, download: 85 });
    const textColor = `text-${color}-400`;

    React.useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ping: Math.max(10, prev.ping + (Math.random() > 0.5 ? 2 : -2)),
                upload: Math.max(5, prev.upload + (Math.random() > 0.5 ? 1 : -1)),
                download: Math.max(50, prev.download + (Math.random() > 0.5 ? 5 : -5)),
            }));
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`text-[10px] leading-tight ${textColor} space-y-1`}>
            <div className="flex justify-between">
                <span className="opacity-70">SERVER:</span>
                <span className="font-bold animate-pulse text-green-400">ONLINE</span>
            </div>
            <div className="flex justify-between">
                <span className="opacity-70">PING:</span>
                <span>{stats.ping}ms</span>
            </div>
            <div className="flex justify-between">
                <span className="opacity-70">UP:</span>
                <span>{stats.upload} Mb/s</span>
            </div>
            <div className="flex justify-between">
                <span className="opacity-70">DOWN:</span>
                <span>{stats.download} Mb/s</span>
            </div>
        </div>
    );
};

export const RotatingGlobe = ({ color = 'cyan' }) => {
    const borderColor = `border-${color}-500`;
    const gradient = color === 'cyan' ? 'rgba(6,182,212,0.2)'
        : color === 'purple' ? 'rgba(192,132,252,0.2)'
            : color === 'emerald' ? 'rgba(52,211,153,0.2)'
                : 'rgba(251,146,60,0.2)';

    return (
        <div className={`relative w-24 h-24 border ${borderColor}/30 rounded-full flex items-center justify-center overflow-hidden transition-colors duration-1000`}>
            <div className="absolute inset-0" style={{ background: `radial-gradient(circle, ${gradient} 0%, transparent 70%)` }} />
            <div className="grid grid-cols-4 grid-rows-4 gap-1 w-full h-full animate-[spin_10s_linear_infinite] opacity-50">
                {[...Array(16)].map((_, i) => (
                    <div key={i} className={`border-[0.5px] ${borderColor}/20`} />
                ))}
            </div>
        </div>
    );
};

export const ScrollingLog = ({ color = 'cyan' }) => {
    const [logs, setLogs] = React.useState([]);
    const textColor = `text-${color}-500`;
    const borderColor = `border-${color}-500/50`;

    React.useEffect(() => {
        const lines = [
            "SCANNING NETWORK...",
            "ENCRYPTING DATA STREAM...",
            "OPTIMIZING NEURAL PATHWAYS...",
            "UPLOADING TO CLOUD...",
            "CHECKING SYSTEM INTEGRITY...",
            "ACCESSING MAIN DATABASE...",
            "SYNCHRONIZING PROTOCOLS..."
        ];
        const interval = setInterval(() => {
            setLogs(prev => [lines[Math.floor(Math.random() * lines.length)], ...prev].slice(0, 5));
        }, 800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`font-mono text-[10px] ${textColor}/70 h-24 overflow-hidden flex flex-col-reverse transition-colors duration-1000`}>
            {logs.map((log, i) => (
                <div key={i} className={`opacity-70 border-l-2 ${borderColor} pl-2 mb-1`}>
                    {`>> ${log}`}
                </div>
            ))}
        </div>
    );
};
