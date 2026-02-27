import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Wand2, ChevronRight, Ban } from 'lucide-react';

const SuccessMessage = () => {
  useEffect(() => {
    const end = Date.now() + 10 * 1000;
    const colors = ['#ffffff', '#ffccd5', '#ff4d6d', '#ff758f'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center text-center p-6 w-full max-w-sm"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          y: [0, -10, 0]
        }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mb-8 text-white drop-shadow-2xl"
      >
        <Heart size={100} fill="currentColor" />
      </motion.div>

      <h1 className="text-5xl font-playfair font-black text-white mb-6 leading-[1.1]">
        Happy Anniversary! ❤️
      </h1>

      <p className="text-2xl font-playfair italic text-white/90 mb-12">
        "Never ever i leave you"
      </p>

      <div className="h-px w-32 bg-white/20 mb-8" />

      <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">
        You made the right choice
      </p>
    </motion.div>
  );
};

export default function App() {
  const [stage, setStage] = useState('intro'); // intro, question, success
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const containerRef = useRef(null);

  // Smooth springs for the No button
  const springX = useSpring(0, { stiffness: 500, damping: 30 });
  const springY = useSpring(0, { stiffness: 500, damping: 30 });

  const moveButton = useCallback((e) => {
    if (e && e.cancelable) e.preventDefault();
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const padding = 60;
    const btnW = 100;
    const btnH = 50;

    // Split screen into quadrants and pick one furthest from the current touch
    const mouseX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const mouseY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

    let targetX, targetY;

    // Logic: If user touches top-left, jump to bottom-right, etc.
    if (mouseX < rect.width / 2) {
      targetX = rect.width - btnW - padding;
    } else {
      targetX = padding;
    }

    if (mouseY < rect.height / 2) {
      targetY = rect.height - btnH - padding;
    } else {
      targetY = padding;
    }

    // Add some randomness so it's not always the exact corner
    targetX += (Math.random() - 0.5) * 100;
    targetY += (Math.random() - 0.5) * 100;

    // Clamp to screen
    targetX = Math.max(padding, Math.min(targetX, rect.width - btnW - padding));
    targetY = Math.max(padding, Math.min(targetY, rect.height - btnH - padding));

    springX.set(targetX);
    springY.set(targetY);

    if (!hasMoved) setHasMoved(true);
    setClickCount(prev => prev + 1);
  }, [hasMoved, springX, springY]);

  const phrases = [
    "Are you happy with me? ❤️",
    "Think again... 🥺",
    "Wait, really? 💔",
    "Nice try! 😂",
    "Too slow! 🏃‍♂️",
    "Give up yet? 🥰",
    "I'm un-touchable! 💅",
    "Just click YES! 💖",
  ];

  return (
    <div
      className="fixed inset-0 flex items-center justify-center select-none touch-none overflow-hidden"
      ref={containerRef}
      style={{
        background: 'linear-gradient(180deg, #ff4d6d 0%, #c9184a 100%)'
      }}
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", x: `${Math.random() * 100}vw` }}
            animate={{ y: "-10vh" }}
            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, delay: i * 2 }}
            className="absolute text-white"
          >
            <Heart size={Math.random() * 30 + 10} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center text-center p-8 z-10"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl flex items-center justify-center mb-10 shadow-2xl"
            >
              <Sparkles size={48} className="text-white" />
            </motion.div>
            <h1 className="text-6xl font-playfair font-black text-white mb-4 leading-none tracking-tighter">
              A Special<br />Surprise
            </h1>
            <p className="text-white/60 mb-12 uppercase tracking-[0.3em] text-[10px] font-bold">
              Tap to continue
            </p>
            <button
              onClick={() => setStage('question')}
              className="group w-64 py-5 bg-white text-romantic-700 font-black rounded-2xl shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              REVEAL <ChevronRight size={20} />
            </button>
          </motion.div>
        )}

        {stage === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center text-center w-full h-full p-8 z-10"
          >
            <div className="max-w-sm mb-20">
              <h2 className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-black mb-8">
                The Big Question
              </h2>
              <div className="min-h-[100px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={clickCount}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-4xl font-playfair font-black text-white leading-tight drop-shadow-xl"
                  >
                    {phrases[Math.min(clickCount, phrases.length - 1)]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-full max-w-[280px]">
              <button
                onClick={() => setStage('success')}
                className="w-full py-6 bg-white text-romantic-600 text-2xl font-black rounded-3xl shadow-2xl active:scale-90 transition-transform flex items-center justify-center gap-2"
              >
                YES! ❤️
              </button>

              {!hasMoved ? (
                <button
                  onMouseEnter={moveButton}
                  onTouchStart={moveButton}
                  onClick={moveButton}
                  className="w-full py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl border border-white/20"
                >
                  No 😢
                </button>
              ) : null}
            </div>

            {hasMoved && (
              <motion.button
                style={{
                  x: springX,
                  y: springY,
                  position: 'fixed',
                  left: 0,
                  top: 0
                }}
                onMouseEnter={moveButton}
                onTouchStart={moveButton}
                onClick={moveButton}
                className="px-8 py-3 bg-white/20 backdrop-blur-lg text-white font-bold rounded-2xl border border-white/30 shadow-2xl z-50 whitespace-nowrap"
              >
                No 😢
              </motion.button>
            )}

            {clickCount > 0 && (
              <p className="mt-12 text-white/30 text-[10px] uppercase tracking-[0.3em] font-black">
                Attempts: {clickCount}
              </p>
            )}
          </motion.div>
        )}

        {stage === 'success' && (
          <SuccessMessage key="success" />
        )}
      </AnimatePresence>
    </div>
  );
}
