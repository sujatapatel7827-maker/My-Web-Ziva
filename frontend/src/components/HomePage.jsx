import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Globe, Lock } from 'lucide-react';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="h-screen w-screen bg-black overflow-hidden flex flex-col items-center justify-center relative font-mono text-cyan-400">
            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Content */}
            <div className="z-10 text-center space-y-8 p-8 border border-cyan-500/30 bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-[0_0_50px_rgba(34,211,238,0.2)] max-w-2xl w-full mx-4 relative overflow-hidden group transition-all duration-500 hover:shadow-[0_0_80px_rgba(34,211,238,0.4)]">

                {/* Slide Hover Effect Background - Brought to front with z-20 */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/0 via-cyan-500/30 to-cyan-500/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 z-20 pointer-events-none"></div>
                <div className="mb-8">
                    <h2 className="text-xs tracking-[0.5em] opacity-70 mb-2">STARK INDUSTRIES</h2>
                    <h1 className="text-6xl font-bold tracking-[0.2em] drop-shadow-[0_0_15px_currentColor]">
                        Ziva
                    </h1>
                    <div className="h-1 w-32 bg-cyan-500 mx-auto mt-4 rounded-full shadow-[0_0_10px_currentColor]"></div>
                </div>

                <p className="text-lg opacity-80 leading-relaxed">
                    ADVANCED AI ASSISTANT PROTOCOL INITIALIZED.<br />
                    <span className="text-xs tracking-widest bg-cyan-900/40 px-2 py-1 rounded border border-cyan-500/20">
                        STEP 1: REGISTER ID &nbsp; &rarr; &nbsp; STEP 2: LOGIN TO TERMINAL
                    </span>
                </p>

                <div className="grid grid-cols-1 gap-4 w-full max-w-xs mx-auto">
                    <button
                        onClick={() => navigate('/login')}
                        className="group relative px-8 py-4 bg-cyan-500/10 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded overflow-hidden"
                    >
                        <div className="absolute inset-0 w-1 bg-cyan-400 group-hover:w-full transition-all duration-500 opacity-10"></div>
                        <span className="relative flex items-center justify-center gap-2 tracking-widest font-bold">
                            <Lock size={18} /> ACCESS TERMINAL (LOGIN)
                        </span>
                    </button>

                    <button
                        onClick={() => navigate('/register')}
                        className="group relative px-8 py-4 bg-cyan-500/10 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded overflow-hidden"
                    >
                        <div className="absolute inset-0 w-1 bg-cyan-400 group-hover:w-full transition-all duration-500 opacity-10"></div>
                        <span className="relative flex items-center justify-center gap-2 tracking-widest font-bold">
                            <Shield size={18} /> NEW PROTOCOL (REGISTER)
                        </span>
                    </button>
                </div>
            </div>

            {/* Footer Status */}
            <div className="absolute bottom-8 flex gap-8 text-[10px] tracking-widest opacity-50">
                <div className="flex items-center gap-2"><Shield size={12} /> SYSTEM SECURE</div>
                <div className="flex items-center gap-2"><Zap size={12} /> POWER STABLE</div>
                <div className="flex items-center gap-2"><Globe size={12} /> NETWORK ONLINE</div>
            </div>
        </div>
    );
};

export default HomePage;
