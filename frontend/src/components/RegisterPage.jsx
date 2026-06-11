import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Lock, Mail, ChevronRight } from 'lucide-react';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleRegister = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password) {
            setError('WARNING: ALL FIELDS REQUIRED FOR PROTOCOL INITIATION');
            return;
        }
        console.log("Registering...", formData);
        // Save to local storage for simulation
        localStorage.setItem('ziva_user', JSON.stringify({ name: formData.name, email: formData.email }));
        navigate('/login');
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

            <div className="z-10 w-full max-w-md p-8 border border-cyan-500/30 bg-gray-900/90 backdrop-blur rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(34,211,238,0.3)] hover:border-cyan-400 group relative overflow-hidden">

                {/* Slide Hover Effect Background - Brought to front with z-20 */}
                {/* Slide Hover Effect Background - Brought to front with z-20 */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/0 via-cyan-500/30 to-cyan-500/0 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 z-20 pointer-events-none"></div>

                <h2 className="text-2xl font-bold tracking-[0.2em] mb-8 text-center border-b border-cyan-500/30 pb-4 group-hover:text-cyan-300 transition-colors">
                    NEW ID GENERATION
                </h2>

                {error && (
                    <div className="mb-4 p-2 bg-red-500/20 border border-red-500 text-red-400 text-xs text-center tracking-widest animate-pulse">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs tracking-widest opacity-70 ml-1">DESIGNATION (NAME)</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-black/50 border border-cyan-500/30 rounded p-2.5 pl-10 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all text-sm"
                                placeholder="ENTER FULL NAME..."
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest opacity-70 ml-1">COMM CHANNEL (EMAIL)</label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-3 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-black/50 border border-cyan-500/30 rounded p-2.5 pl-10 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all text-sm"
                                placeholder="ENTER EMAIL..."
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest opacity-70 ml-1">ACCESS CODE</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-3 text-cyan-500/50 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full bg-black/50 border border-cyan-500/30 rounded p-2.5 pl-10 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all text-sm"
                                placeholder="CREATE PASSWORD..."
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-8 p-3 bg-cyan-600/10 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all duration-300 rounded font-bold tracking-widest flex items-center justify-center gap-2 group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 w-1 bg-cyan-400 group-hover:w-full transition-all duration-500 opacity-10"></div>
                        <span className="relative flex items-center justify-center gap-2">
                            INITIATE REGISTRATION <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button onClick={() => navigate('/login')} className="text-xs opacity-50 hover:opacity-100 hover:text-cyan-300 transition-all underline decoration-dotted">
                        ALREADY HAVE CREDENTIALS? LOGIN
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
