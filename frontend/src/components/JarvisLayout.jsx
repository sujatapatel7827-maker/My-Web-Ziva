import ReactMarkdown from "react-markdown";
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mic, MicOff, Send, Settings, Shield, Zap, BookOpen } from 'lucide-react';
import ArcReactor from './ArcReactor';
import HoloCard from './HoloCard';
import { BatteryBar, RotatingGlobe, ScrollingLog, LiveCPU, LiveNet } from './HUDModules';
import { Menu } from "lucide-react";

const JarvisLayout = () => {
    const [questionCount, setQuestionCount] = useState(0);
    const [listening, setListening] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'system', content: 'SYSTEM INITIALIZED. WELCOME SIR.' }
    ]);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem("ziva_user")));
    const [input, setInput] = useState('');
    const [time, setTime] = useState(new Date().toLocaleTimeString());
    const [theme, setTheme] = useState('cyan');
    const [isOffline, setIsOffline] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();
    const [speaking, setSpeaking] = useState(false);
    const [interviewMode, setInterviewMode] = useState(false);
    const [learningMode, setLearningMode] = useState(false);

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setSpeaking(false);
    };
    // Theme Colors Mapping
    const themeColors = {
        cyan: { text: 'text-cyan-400', border: 'border-cyan-500', bg: 'bg-cyan-500', shadow: 'shadow-cyan-500', glow: 'text-cyan-100' },
        purple: { text: 'text-purple-400', border: 'border-purple-500', bg: 'bg-purple-500', shadow: 'shadow-purple-500', glow: 'text-purple-100' },
        emerald: { text: 'text-emerald-400', border: 'border-emerald-500', bg: 'bg-emerald-500', shadow: 'shadow-emerald-500', glow: 'text-emerald-100' },
        orange: { text: 'text-orange-400', border: 'border-orange-500', bg: 'bg-orange-500', shadow: 'shadow-orange-500', glow: 'text-orange-100' },
    };

    const tc = themeColors[theme];
    useEffect(() => {
        if (location.state) {
            // New format: { title, messages: [...] }
            if (location.state.messages) {
                setMessages(location.state.messages);
            } 
            // Old format: { title, message: { role, content } }
            else if (location.state.message) {
                setMessages([location.state.message]);
            }
            // Direct message object format
            else if (location.state.role) {
                setMessages([location.state]);
            }
        }
    }, [location.state]);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const cycleTheme = () => {
        const themes = ['cyan', 'purple', 'emerald', 'orange'];
        const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
        setTheme(themes[nextIndex]);
    };

    const [language, setLanguage] = useState('ENGLISH');
    const languages = ['ENGLISH', 'HINDI', 'SPANISH', 'FRENCH', 'GERMAN', 'RUSSIAN', 'JAPANESE'];

    const cycleLanguage = (direction) => {
        const currentIndex = languages.indexOf(language);
        let nextIndex;
        if (direction === 'next') {
            nextIndex = (currentIndex + 1) % languages.length;
        } else {
            nextIndex = (currentIndex - 1 + languages.length) % languages.length;
        }
        setLanguage(languages[nextIndex]);
    };

    const handleSendMessage = async (manualText = null) => {

        const userObj = localStorage.getItem("ziva_user");
        if (!userObj && questionCount >= 2) {
            alert("Please login to continue using Ziva AI");
            navigate("/login");
            return;
        }
        setQuestionCount(questionCount + 1);

        const textToSend = manualText || input;
        if (!textToSend?.trim()) return;

        // Specialized context
        let finalMessage = textToSend;
        if (interviewMode) {
            finalMessage = `[INTERVIEW_MODE_ACTIVE] Topic: Career/General. The user is answering: "${textToSend}". Evaluate, correct if needed, and ask the next question.`;
        } else if (learningMode) {
            finalMessage = `[LEARNING_MODE_ACTIVE] The user is practicing English: "${textToSend}". Correct their grammar, explain the mistake briefly, and continue the conversation to help them learn.`;
        }

        const userMsg = { role: 'user', content: textToSend };

        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Local Command for Reading
        if (textToSend.toLowerCase().includes('read screen') || textToSend.toLowerCase().includes('screen padho')) {
            const lastMsg = messages[messages.length - 1]?.content || "System Online";
            const reply = `Reading screen: ${lastMsg}`;
            const aiMsg = { role: 'assistant', content: `[OFFLINE] ${reply}` };

            setMessages(prev => {
                const updated = [...prev, aiMsg];
                saveChat(updated);
                return updated;
            });
            speak(reply);
            return;
        }

        try {
            const response = await fetch("http://localhost:8081/api/ai/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: finalMessage,
                    language: language 
                })
            });

            if (response.ok) {
                const data = await response.text();
                const aiMsg = { role: 'assistant', content: data };
                
                setMessages(prev => [...prev, aiMsg]);
                
                // Save this specific Q&A pair as a separate history entry
                saveChat([userMsg, aiMsg]); 
                
                speak(data);
            } else {
                const errorMsg = { role: 'error', content: 'CONNECTION INTERRUPTED.' };
                setMessages(prev => [...prev, errorMsg]);
                speak("Connection interrupted.");
            }
        } catch (error) {
            console.warn("Backend offline, switching to simulation.");
            setIsOffline(true);

            let reply = "SYSTEMS ARE OPERATING IN OFFLINE MODE.";
            const lowerInput = textToSend.toLowerCase();

            if (lowerInput.includes('hi') || lowerInput.includes('hello') || lowerInput.includes('hey')) {
                reply = `GREETINGS. I AM ONLINE AND LISTENING IN [${language}].`;
            } else if (lowerInput.includes('who are you') || lowerInput.includes('name')) {
                reply = "I AM ZIVA, YOUR ADVANCED AI ASSISTANT.";
            } else if (lowerInput.includes('time')) {
                reply = `THE CURRENT TIME IS ${new Date().toLocaleTimeString()}. LANGUAGE: ${language}.`;
            } else if (lowerInput.includes('status') || lowerInput.includes('report')) {
                reply = "ALL SYSTEMS NOMINAL. RUNNING DIAGNOSTICS... COMPLETE.";
            } else if (lowerInput.includes('image') || lowerInput.includes('photo') || lowerInput.includes('pic')) {
                reply = "TO ADD AN IMAGE, USE THE IMAGE TAG: <img src='path/to/image.jpg' />. ENSURE THE PATH IS CORRECT.";
            } else if (lowerInput.includes('help') || lowerInput.includes('madad')) {
                reply = "I CAN ASSIST WITH SYSTEM STATUS, TIME, AND BASIC QUERIES. FOR ADVANCED CODING HELP, PLEASE CONNECT THE BACKEND.";
            } else if (lowerInput.includes('code') || lowerInput.includes('program')) {
                reply = "CODING PROTOCOLS INITIALIZED. PLEASE SPECIFY THE LANGUAGE OR FUNCTION YOU WISH TO GENERATE.";
            } else {
                const responses = [
                    "PROCESSING DATA... SERVER OFFLINE.",
                    "UNABLE TO ACCESS CLOUD KNOWLEDGE BASE.",
                    "I AM LISTENING, BUT MY CORE LOGIC IS OFFLINE.",
                    "COMMAND RECEIVED. WAITING FOR SERVER LINK.",
                    "ACCESSING LOCAL CACHE... NO DATA FOUND."
                ];
                reply = responses[Math.floor(Math.random() * responses.length)];
            }

            const aiMsg = { role: 'assistant', content: `[OFFLINE] ${reply}` };
            setMessages(prev => [...prev, aiMsg]);
            
            // Save this specific Q&A pair
            saveChat([userMsg, aiMsg]);
            
            speak(reply);
        }
    };

    const speak = (text) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);

        // Map UI language names to BCP 47 codes
        const langMap = {
            'ENGLISH': 'en-US',
            'HINDI': 'hi-IN',
            'SPANISH': 'es-ES',
            'FRENCH': 'fr-FR',
            'GERMAN': 'de-DE',
            'RUSSIAN': 'ru-RU',
            'JAPANESE': 'ja-JP'
        };

        const targetLang = langMap[language] || 'en-US';
        utterance.lang = targetLang;

        // Optimized voice selection
        const voices = window.speechSynthesis.getVoices();
        
        // Priority list for voices (Premium/Natural sounding)
        const priorityVoices = {
            'ENGLISH': ['Google US English', 'Microsoft Zira', 'Microsoft Aria', 'Microsoft Guy', 'Google'],
            'HINDI': ['Google हिन्दी', 'Google Hindi', 'Microsoft Hemant', 'Microsoft Kalpana', 'Hindi', 'हिन्दी']
        };

        const currentPriority = priorityVoices[language] || [];
        let selectedVoice = null;
        
        // 1. Try priority voices for the current language
        for (const pName of currentPriority) {
            selectedVoice = voices.find(v => v.name.includes(pName));
            if (selectedVoice) break;
        }

        // 2. Fallback to any voice with matching language code
        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang === targetLang);
        }

        // 3. Fallback to language prefix
        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang.startsWith(targetLang.split('-')[0]));
        }

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        // Optimized settings for maximum clarity
        utterance.pitch = 1.0; 
        utterance.rate = 0.9; // Slightly slower for better understanding
        utterance.volume = 1.0;

        setSpeaking(true);
        utterance.onend = () => {
            setSpeaking(false);
            // In Interview or Learning Mode, automatically start listening for the user's answer
            if (interviewMode || learningMode) {
                setTimeout(() => toggleListening(), 500);
            }
        };

        window.speechSynthesis.speak(utterance);
    };
    const toggleListening = () => {
        window.speechSynthesis.cancel();
        setSpeaking(false);

        if (listening) {
            setListening(false);
        } else {
            setListening(true);
            startVoiceRec();
        }
    };

    const startVoiceRec = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Voice not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        
        // Map UI language to BCP 47 for recognition accuracy
        const langMap = {
            'ENGLISH': 'en-US',
            'HINDI': 'hi-IN',
            'SPANISH': 'es-ES',
            'FRENCH': 'fr-FR',
            'GERMAN': 'de-DE',
            'RUSSIAN': 'ru-RU',
            'JAPANESE': 'ja-JP'
        };
        recognition.lang = langMap[language] || 'en-US';
        
        recognition.continuous = false; // We want it to stop after a natural pause
        recognition.interimResults = true; // Show results as they come

        recognition.onstart = () => {
            setListening(true);
            setInput(''); // Clear input for new recording
        };
        
        recognition.onend = () => setListening(false);

        let finalTranscript = '';
        recognition.onresult = (event) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }

            // Show both final and interim results in the input box
            const transcript = (finalTranscript + interimTranscript)
                .replace(/jeeva/gi, "Ziva")
                .replace(/zee va/gi, "Ziva")
                .replace(/zeeva/gi, "Ziva")
                .replace(/jeevaa/gi, "Ziva");
                
            setInput(transcript);
        };

        // Handle error cases
        recognition.onerror = (event) => {
            console.error("Speech Recognition Error", event.error);
            setListening(false);
        };

        // When the user stops talking (natural pause)
        recognition.onspeechend = () => {
            recognition.stop();
            // Wait a moment for the final results to settle before sending
            setTimeout(() => {
                const currentInput = document.querySelector('input').value; 
                if (currentInput.trim()) {
                    handleSendMessage(currentInput);
                }
            }, 800);
        };

        recognition.start();
    };
    const saveChat = (interactionMessages) => {
        const today = new Date().toLocaleDateString();
        let history = JSON.parse(localStorage.getItem("ziva_chat_history")) || {};
        
        if (!history[today]) {
            history[today] = [];
        }

        const userMsg = interactionMessages.find(m => m.role === 'user');
        const title = userMsg ? userMsg.content.substring(0, 40) : "Interaction Log";

        const sessionData = {
            id: Date.now() + Math.random(), // Unique ID for every interaction
            title: title,
            messages: interactionMessages // Only the pair (Q&A)
        };

        // Always add as a new entry
        history[today].push(sessionData);

        localStorage.setItem("ziva_chat_history", JSON.stringify(history));
    };

    return (
        <div className={`h-screen w-screen bg-black overflow-hidden flex flex-col relative font-mono ${tc.text} transition-colors duration-1000 p-4`}>

            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: `linear-gradient(${theme === 'cyan' ? 'rgba(34,211,238,0.1)' : theme === 'purple' ? 'rgba(192,132,252,0.1)' : 'rgba(255,255,255,0.1)'} 1px, transparent 1px),
                    linear-gradient(90deg, ${theme === 'cyan' ? 'rgba(34,211,238,0.1)' : theme === 'purple' ? 'rgba(192,132,252,0.1)' : 'rgba(255,255,255,0.1)'} 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Continuous Scanning Line */}
            <div className={`absolute left-0 w-full h-0.5 ${tc.bg} shadow-[0_0_20px_currentColor] z-50 pointer-events-none animate-scanline opacity-50`}></div>

            {/* Decorative Corners */}
            <div className={`absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 ${tc.border} rounded-tl-3xl opacity-80`}></div>
            <div className={`absolute top-0 right-0 w-32 h-32 border-r-4 border-t-4 ${tc.border} rounded-tr-3xl opacity-80`}></div>
            <div className={`absolute bottom-0 left-0 w-32 h-32 border-l-4 border-b-4 ${tc.border} rounded-bl-3xl opacity-80`}></div>
            <div className={`absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 ${tc.border} rounded-br-3xl opacity-80`}></div>

            {/* Header / Top Bar */}
            <div className={`flex justify-between items-end border-b ${tc.border} pb-2 mb-4 relative z-10 mx-4 h-16 shrink-0`}>
                <div className="flex items-center gap-4">

                    <button
                        onClick={() => navigate("/history")}
                        className={`p-2 border ${tc.border} rounded hover:bg-white/10`}
                    >
                        <Menu size={18} />
                    </button>
                    <div>
                        <h2 className="text-xs tracking-[0.5em] opacity-70 mb-1">STARK INDUSTRIES</h2>
                        <h1 className={`text-4xl font-bold tracking-[0.2em] ${tc.text} drop-shadow-[0_0_10px_currentColor]`}>
                            Ziva
                        </h1>
                    </div>
                </div>

                <div className="flex gap-4 items-center">
                    <button onClick={() => {
                        const user = localStorage.getItem("ziva_user");
                        if (!user) {
                            navigate("/login");
                        }
                        else {
                            navigate("/profile");
                        }
                    }}
                        className={`w-8 h-8 rounded-full border ${tc.border} flex items-center justify-center hover:bg-white/10 transition-all text-xs font-bold group relative overflow-hidden`}>
                        <div className={`absolute inset-0 bg-gradient-to-tr from-transparent to-white/20`}></div>
                        {user ? user.name.charAt(0) : "?"}
                    </button>
                    {!user && (
                        <div
                            onClick={() => navigate("/login")}
                            className="text-[10px] text-red-400 text-center cursor-pointer animate-pulse hover:text-red-300">
                            LOGIN
                        </div>
                    )}
                    <button onClick={cycleTheme} className={`p-2 border ${tc.border} rounded hover:bg-white/5 transition-all flex gap-2 items-center text-xs`}>
                        <Settings size={14} /> THEME
                    </button>


                    {/* Language Slider */}
                    <div className={`flex items-center border ${tc.border} rounded overflow-hidden`}>
                        <button onClick={() => cycleLanguage('prev')} className={`p-2 hover:bg-white/10 transition-colors ${tc.text} border-r ${tc.border}`}>
                            &lt;
                        </button>
                        <div className={`px-4 text-xs font-bold min-w-[80px] text-center ${tc.text}`}>
                            {language}
                        </div>
                        <button onClick={() => cycleLanguage('next')} className={`p-2 hover:bg-white/10 transition-colors ${tc.text} border-l ${tc.border}`}>
                            &gt;
                        </button>
                    </div>


                    <HoloCard title="SYSTEM" theme={tc}>V.2.0 | ONLINE</HoloCard>
                    <HoloCard title="TIME" theme={tc}>{time}</HoloCard>
                </div>
            </div>

            {/* Main Grid */}
            <div className="flex-1 grid grid-cols-12 gap-2 mx-4 mb-4 relative z-10 min-h-0">

                {/* Left Panel - Compact */}
                <div className="col-span-2 flex flex-col gap-2 overflow-y-auto pr-1 scrollbar-none">
                    <button 
                        onClick={() => {
                            setInterviewMode(!interviewMode);
                            if (!interviewMode) {
                                handleSendMessage("SYSTEM: START INTERVIEW MODE. GREET THE USER AND ASK THE FIRST QUESTION.");
                            }
                        }}
                        className={`w-full p-3 border ${interviewMode ? 'border-green-500 bg-green-500/20' : tc.border} rounded-lg bg-black/40 backdrop-blur-md transition-all flex flex-col gap-1 relative overflow-hidden group mb-1 shrink-0`}
                    >
                        <div className={`absolute top-0 left-0 w-full h-0.5 ${interviewMode ? 'bg-green-500' : 'bg-yellow-500'} opacity-50`}></div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-[8px] tracking-[0.2em] opacity-50">STX_INTV</span>
                            <Zap size={12} className={interviewMode ? "text-green-400 animate-pulse" : "text-yellow-400"} />
                        </div>
                        <div className={`text-[10px] font-bold tracking-widest ${interviewMode ? 'text-green-400' : tc.text}`}>
                            INTERVIEW_{interviewMode ? "ACTIVE" : "STANDBY"}
                        </div>
                    </button>
                    <HoloCard title="CPU" theme={tc} className="min-h-0">
                        <LiveCPU color={theme} />
                    </HoloCard>

                    <HoloCard title="NET" theme={tc} className="min-h-0">
                        <LiveNet color={theme} />
                    </HoloCard>

                    <HoloCard title="LOC" theme={tc} className="min-h-0">
                        <div className="text-xs">
                            DELHI, IN<br />
                            24°C
                        </div>
                    </HoloCard>
                </div>

                {/* Center - Visualizer (Expanded) */}
                <div className="col-span-8 flex flex-col items-center relative">

                    <div className="absolute top-20 left-1/2 transform -translate-x-1/2 pointer-events-none">
                        <ArcReactor listening={listening} theme={theme} />
                    </div>

                    {/* Chat Display */}
                    <div className={`w-full h-[60vh] overflow-y-auto border-t ${tc.border} pt-3 scrollbar-hide bg-black/40 backdrop-blur-sm rounded-lg p-3 mt-2 relative`}>
                        {interviewMode && (
                            <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500 rounded-full text-[10px] text-green-400 animate-pulse z-20">
                                <Shield size={12} /> INTERVIEW_ACTIVE
                            </div>
                        )}
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`mb-2 ${msg.role === 'user' ? 'text-right text-white' : `text-left ${tc.text}`}`}>
                                <span className="px-3 py-1 rounded inline-block bg-white/5 border border-white/10 text-xs">
                                    {msg.role === 'user' ? '> ' : ''}
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </span>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                </div>

                {/* Right Panel - Compact */}
                <div className="col-span-2 flex flex-col gap-2 overflow-y-auto pl-1 scrollbar-none">
                    <button 
                        onClick={() => {
                            setLearningMode(!learningMode);
                            if (!learningMode) {
                                handleSendMessage("SYSTEM: START ENGLISH LEARNING MODE. INTRODUCE YOURSELF AS A TEACHER AND ASK THE USER HOW THEY ARE.");
                            }
                        }}
                        className={`w-full p-3 border ${learningMode ? 'border-blue-500 bg-blue-500/20' : tc.border} rounded-lg bg-black/40 backdrop-blur-md transition-all flex flex-col gap-1 relative overflow-hidden group mb-1 shrink-0`}
                    >
                        <div className={`absolute top-0 left-0 w-full h-0.5 ${learningMode ? 'bg-blue-500' : 'bg-purple-500'} opacity-50`}></div>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-[8px] tracking-[0.2em] opacity-50">STX_EDU</span>
                            <BookOpen size={12} className={learningMode ? "text-blue-400 animate-pulse" : "text-purple-400"} />
                        </div>
                        <div className={`text-[10px] font-bold tracking-widest ${learningMode ? 'text-blue-400' : tc.text}`}>
                            ENGLISH_{learningMode ? "LEARNING" : "TUTOR"}
                        </div>
                    </button>

                    <HoloCard title="SYS" theme={tc} className="min-h-0">
                        <div className="text-[10px] leading-tight">
                            [OK] VOICE<br />
                            [OK] VISION
                        </div>
                    </HoloCard>
                    <HoloCard title="PWR" theme={tc} className="min-h-0">
                        <BatteryBar color={theme} />
                    </HoloCard>
                    <HoloCard title="LOG" theme={tc} className="h-32 min-h-0">
                        <ScrollingLog color={theme} />
                    </HoloCard>
                </div>
            </div>

            {/* Input Area */}
            <div className={`h-16 border-t ${tc.border} flex items-center gap-4 px-6 bg-black relative z-10 shrink-0`}>

                <button
                    onClick={toggleListening}
                    className={`p-3 rounded-full border ${tc.border} transition-all`}
                >

                    {listening ? (
                        <Mic size={20} className="text-green-400" />
                    ) : (
                        <MicOff size={20} className="text-gray-500" />
                    )}

                </button>

                <input
                    type="text"
                    value={input}
                    onChange={(e) => {
                        setInput(e.target.value);
                        if (speaking) stopSpeaking();
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="ENTER COMMAND..."
                    className={`flex-1 bg-transparent border-b ${tc.border} p-2 ${tc.glow} placeholder-gray-600 focus:outline-none focus:border-white font-mono tracking-wider`}
                />

                <button
                    onClick={() => handleSendMessage()}
                    className={`p-2 ${tc.text} hover:text-white transition-colors`}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
};

export default JarvisLayout;
