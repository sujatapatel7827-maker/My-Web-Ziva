import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, MessageSquare, ArrowLeft, Calendar, History } from "lucide-react";
import HoloCard from "./HoloCard";

const ChatHistory = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState(
        JSON.parse(localStorage.getItem("ziva_chat_history")) || {}
    );

    const deleteChat = (date, index) => {
        let updatedHistory = { ...history };
        updatedHistory[date].splice(index, 1);

        if (updatedHistory[date].length === 0) {
            delete updatedHistory[date];
        }

        localStorage.setItem("ziva_chat_history", JSON.stringify(updatedHistory));
        setHistory(updatedHistory);
    };

    // Default theme colors matching JarvisLayout
    const theme = {
        text: 'text-cyan-400',
        border: 'border-cyan-500',
        bg: 'bg-cyan-500',
        shadow: 'shadow-cyan-500'
    };

    return (
        <div className="min-h-screen w-screen bg-black text-cyan-400 font-mono relative overflow-hidden p-8">
            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Continuous Scanning Line */}
            <div className="absolute left-0 w-full h-0.5 bg-cyan-500 shadow-[0_0_20px_cyan] z-50 pointer-events-none animate-scanline opacity-30"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex justify-between items-center mb-8 border-b border-cyan-500/30 pb-4">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate("/")}
                            className="p-2 border border-cyan-500 rounded hover:bg-cyan-500/20 transition-all flex items-center gap-2 text-xs"
                        >
                            <ArrowLeft size={16} /> BACK
                        </button>
                        <div>
                            <h2 className="text-xs tracking-[0.5em] opacity-70">STARK INDUSTRIES</h2>
                            <h1 className="text-3xl font-bold tracking-widest flex items-center gap-3">
                                <History className="text-cyan-400" /> CHAT_LOGS
                            </h1>
                        </div>
                    </div>
                    <div className="text-right hidden sm:block flex flex-col gap-2">
                        <div className="flex flex-col items-end">
                            <div className="text-[10px] opacity-50">SYSTEM_STATUS</div>
                            <div className="text-xs text-green-400">ENCRYPTED_ACCESS</div>
                        </div>
                        <button 
                            onClick={() => {
                                if(window.confirm("DELETE ALL HISTORY LOGS?")) {
                                    localStorage.removeItem("ziva_chat_history");
                                    setHistory({});
                                }
                            }}
                            className="text-[10px] text-red-500 hover:text-red-400 border border-red-500/30 px-2 py-1 rounded mt-2 transition-all"
                        >
                            DELETE_ALL_DATA
                        </button>
                    </div>
                </div>

                {/* History Content */}
                {Object.keys(history).length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 border border-dashed border-cyan-500/20 rounded-xl">
                        <History size={48} className="opacity-20 mb-4" />
                        <p className="opacity-50 tracking-widest">NO_LOGS_FOUND_IN_CACHE</p>
                    </div>
                ) : (
                    <div className="space-y-8 h-[70vh] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-cyan-500/20 scrollbar-track-transparent">
                        {Object.keys(history).sort((a, b) => new Date(b) - new Date(a)).map((date) => (
                            <div key={date} className="animate-in fade-in slide-in-from-left duration-500">
                                <div className="flex items-center gap-3 mb-4">
                                    <Calendar size={14} className="text-cyan-500" />
                                    <h3 className="text-xs font-bold tracking-widest opacity-80 border-b border-cyan-500/50 pr-8">
                                        {date}
                                    </h3>
                                </div>

                                <div className="grid gap-3">
                                    {history[date].map((chat, index) => (
                                        <div key={index} className="group">
                                            <div className="relative border border-cyan-500/20 bg-gray-900/40 backdrop-blur-md p-4 rounded-lg flex justify-between items-center hover:border-cyan-500/60 hover:bg-cyan-900/10 transition-all duration-300">
                                                <div 
                                                    className="flex items-center gap-4 cursor-pointer flex-1"
                                                    onClick={() => navigate("/", { state: chat })}
                                                >
                                                    <div className="w-10 h-10 rounded border border-cyan-500/30 flex items-center justify-center bg-cyan-500/5 group-hover:bg-cyan-500/20 transition-all">
                                                        <MessageSquare size={18} />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold tracking-tight mb-0.5 truncate max-w-md">
                                                            {chat.title || "Untitled Conversation"}
                                                        </div>
                                                        <div className="text-[10px] opacity-50 font-mono">
                                                            {chat.messages 
                                                                ? chat.messages[chat.messages.length - 1]?.content.substring(0, 60)
                                                                : chat.message?.content.substring(0, 60)}...
                                                        </div>
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => deleteChat(date, index)}
                                                    className="p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded transition-all opacity-0 group-hover:opacity-100"
                                                    title="Delete Log"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Corner Decorative Elements */}
            <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-cyan-500/30 rounded-tl-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-cyan-500/30 rounded-br-3xl pointer-events-none"></div>
        </div>
    );
};

export default ChatHistory;