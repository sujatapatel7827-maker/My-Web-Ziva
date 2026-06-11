import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Shield, Activity, Database, LogOut } from 'lucide-react';

const UserProfile = () => {
    const navigate = useNavigate();

    const storedUser = JSON.parse(
        localStorage.getItem('ziva_user') || '{"name":"Operative","email":"unknown@stark.com"}'
    );

    const user = {
        name: storedUser.name,
        email: storedUser.email.toLowerCase(),
        clearance: "LEVEL 10",
        id: "DEV-882-ALPHA",
        joined: new Date().toLocaleDateString()
    };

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

            <button
                onClick={() => navigate('/chat')}
                className="absolute top-8 left-8 flex items-center gap-2 text-xs opacity-60 hover:opacity-100 transition-opacity"
            >
                <ArrowLeft size={14} /> RETURN TO TERMINAL
            </button>

            <div className="z-10 w-full max-w-4xl p-8 flex gap-8">

                {/* Left Card: Avatar & Basic Info */}
                <div className="w-1/3 bg-gray-900/80 border border-cyan-500/30 rounded-xl p-6 text-center shadow-[0_0_30px_rgba(34,211,238,0.1)] backdrop-blur">
                    <div className="relative w-32 h-32 mx-auto mb-6 rounded-full border-4 border-cyan-500/30 p-1">
                        <div className="w-full h-full rounded-full bg-cyan-500/10 flex items-center justify-center overflow-hidden">
                            <User size={64} className="text-cyan-400 opacity-80" />
                        </div>
                        <div className="absolute inset-0 border-t-2 border-cyan-400 rounded-full animate-spin duration-[10s]"></div>
                    </div>

                    <h2 className="text-xl font-bold tracking-widest mb-1">{user.name}</h2>
                    <p className="text-xs opacity-60 tracking-wider mb-6">{user.email}</p>

                    <button
                        onClick={() => {
                            localStorage.removeItem('ziva_user');
                            navigate('/');
                        }}
                        className="w-full py-2 border border-red-500/50 bg-red-500/10 text-red-400 text-xs tracking-widest hover:bg-red-500 hover:text-black transition-all rounded flex items-center justify-center gap-2"
                    >
                        <LogOut size={14} /> TERMINATE SESSION
                    </button>
                </div>

                {/* Right Card: Details & Stats */}
                <div className="w-2/3 bg-gray-900/80 border border-cyan-500/30 rounded-xl p-8 shadow-[0_0_30px_rgba(34,211,238,0.1)] backdrop-blur relative overflow-hidden">
                    {/* Decorative Header */}
                    <div className="absolute top-0 right-0 p-4 opacity-30 text-[10px] tracking-[0.2em] border-l border-b border-cyan-500/30 rounded-bl-lg">
                        PERSONNEL FILE: #8829
                    </div>

                    <h3 className="text-lg font-bold tracking-[0.2em] mb-8 border-b border-cyan-500/20 pb-2">
                        OPERATIVE DETAILS
                    </h3>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-1">
                            <label className="text-[10px] opacity-50 tracking-widest block">CLEARANCE LEVEL</label>
                            <div className="flex items-center gap-2 text-lg text-cyan-300">
                                <Shield size={16} /> {user.clearance}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] opacity-50 tracking-widest block">OPERATIVE ID</label>
                            <div className="text-lg text-cyan-300 font-mono">
                                {user.id}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] opacity-50 tracking-widest block">SYSTEM ACCESS</label>
                            <div className="flex items-center gap-2 text-lg text-cyan-300">
                                <Activity size={16} /> UNRESTRICTED
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-[10px] opacity-50 tracking-widest block">REGISTRATION DATE</label>
                            <div className="flex items-center gap-2 text-lg text-cyan-300">
                                <Database size={16} /> {user.joined}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 p-4 bg-cyan-500/5 border border-cyan-500/20 rounded">
                        <div className="text-[10px] opacity-60 mb-2">RECENT ACTIVITY LOG</div>
                        <div className="space-y-2 text-xs font-mono">
                            <div className="flex justify-between border-b border-cyan-500/10 pb-1">
                                <span>Logged in via Secure Terminal</span>
                                <span className="opacity-50">10:42 AM</span>
                            </div>
                            <div className="flex justify-between border-b border-cyan-500/10 pb-1">
                                <span>Ran Diagnostics Scan</span>
                                <span className="opacity-50">10:38 AM</span>
                            </div>
                            <div className="flex justify-between border-b border-cyan-500/10 pb-1">
                                <span>Updated Profile Encryption</span>
                                <span className="opacity-50">Yesterday</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default UserProfile;
