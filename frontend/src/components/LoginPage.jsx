import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Lock, ChevronRight } from 'lucide-react';

const LoginPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

   const handleLogin = (e) => {
    e.preventDefault();

    if (!name || !password) {
        setError('ACCESS DENIED: CREDENTIALS INCOMPLETE');
        return;
    }

    const storedUser = localStorage.getItem('ziva_user');

    // Agar user register nahi hai
    if (!storedUser) {
        setError("USER NOT FOUND. PLEASE REGISTER FIRST.");
        return;
    }

    const user = JSON.parse(storedUser);

    // Name match check
    if (user.name !== name) {
        setError("INVALID USER. PLEASE REGISTER FIRST.");
        return;
    }

    console.log("Logging in...", name, password);

    navigate('/chat');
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
                onClick={() => navigate('/')}
                className="absolute top-8 left-8 flex items-center gap-2 text-xs opacity-60 hover:opacity-100 transition-opacity"
            >
                <ArrowLeft size={14} /> RETURN TO MAIN
            </button>

            <div className="z-10 w-full max-w-md p-8 border border-cyan-500/30 bg-gray-900/90 backdrop-blur rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.1)]">
                <h2 className="text-2xl font-bold tracking-[0.2em] mb-8 text-center border-b border-cyan-500/30 pb-4">
                    SECURITY CLEARANCE
                </h2>

                {error && (
                    <div className="mb-4 p-2 bg-red-500/20 border border-red-500 text-red-400 text-xs text-center tracking-widest animate-pulse">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs tracking-widest opacity-70 ml-1">USER IDENTITY</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-black/50 border border-cyan-500/30 rounded p-2.5 pl-10 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all text-sm"
                                placeholder="ENTER YOUR NAME..."
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest opacity-70 ml-1">ACCESS CODE</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-3 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black/50 border border-cyan-500/30 rounded p-2.5 pl-10 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all text-sm"
                                placeholder="ENTER PASSWORD..."
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-8 p-3 bg-cyan-600/20 border border-cyan-500 hover:bg-cyan-500 hover:text-black transition-all duration-300 rounded font-bold tracking-widest flex items-center justify-center gap-2 group"
                    >
                        Logging in... <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button onClick={() => navigate('/register')} className="text-xs opacity-50 hover:opacity-100 hover:text-cyan-300 transition-all underline decoration-dotted">
                        Please Register......
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
