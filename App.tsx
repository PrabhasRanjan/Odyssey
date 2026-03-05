import React from 'react';
import { useGeminiLive } from './hooks/useGeminiLive';
import { Mic, MicOff, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function App() {
  const { isConnected, isConnecting, error, isSpeaking, volume, connect, disconnect } = useGeminiLive();

  // Calculate a scale based on volume (0 to 255)
  const userScale = 1 + (volume / 255) * 0.5;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center font-sans overflow-hidden relative">
      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60">
        <motion.div 
          animate={{
            scale: isSpeaking ? [1, 1.1, 1] : 1,
            opacity: isSpeaking ? [0.3, 0.5, 0.3] : 0.3,
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-indigo-900/30 blur-[120px]"
        />
      </div>

      <div className="z-10 flex flex-col items-center max-w-md w-full px-6">
        <h1 className="text-3xl font-light tracking-tight mb-2 text-center">Gemini Live</h1>
        <p className="text-zinc-400 text-sm mb-16 text-center">Real-time voice conversation</p>

        <div className="relative w-64 h-64 flex items-center justify-center mb-16">
          {/* AI Speaking Indicator (Outer Glow) */}
          {isSpeaking && (
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-indigo-500/30 blur-2xl"
            />
          )}
          
          {/* Main Orb */}
          <motion.div
            animate={{ 
              scale: isSpeaking ? [1, 1.05, 1] : userScale,
              boxShadow: isSpeaking 
                ? ['0 0 0px rgba(99, 102, 241, 0)', '0 0 40px rgba(99, 102, 241, 0.5)', '0 0 0px rgba(99, 102, 241, 0)']
                : `0 0 ${volume * 0.5}px rgba(255, 255, 255, ${volume / 255})`
            }}
            transition={isSpeaking ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : { type: 'spring', bounce: 0, duration: 0.1 }}
            className={`w-32 h-32 rounded-full flex items-center justify-center transition-colors duration-500 ${
              isConnected 
                ? isSpeaking ? 'bg-indigo-500' : 'bg-zinc-800' 
                : 'bg-zinc-900 border border-zinc-800'
            }`}
          >
            {isConnecting && <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />}
            {!isConnecting && !isConnected && <MicOff className="w-8 h-8 text-zinc-600" />}
            {isConnected && !isSpeaking && volume > 10 && <Mic className="w-8 h-8 text-zinc-400" />}
          </motion.div>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        <button
          onClick={isConnected ? disconnect : connect}
          disabled={isConnecting}
          className={`px-8 py-4 rounded-full font-medium tracking-wide transition-all duration-300 flex items-center gap-2 ${
            isConnected
              ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20'
              : 'bg-white text-black hover:bg-zinc-200'
          } ${isConnecting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isConnecting ? 'Connecting...' : isConnected ? 'End Conversation' : 'Start Conversation'}
        </button>
        
        {isConnected && (
          <p className="mt-6 text-xs text-zinc-500 uppercase tracking-widest">
            {isSpeaking ? 'AI is speaking...' : 'Listening...'}
          </p>
        )}
      </div>
    </div>
  );
}
