'use client';

import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Section4EngineSound() {
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);
  const barsRef = useRef([]);

  const initAudio = () => {
    if (!audioContextRef.current && audioRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64; // 32 frequency bins
      analyser.smoothingTimeConstant = 0.8; // Smooths out the jumps

      const source = ctx.createMediaElementSource(audioRef.current);
      source.connect(analyser);
      analyser.connect(ctx.destination);

      audioContextRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = source;
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      audio.currentTime = 0;
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const drawVisualizer = () => {
    if (!analyserRef.current || !audioRef.current) return;
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    barsRef.current.forEach((bar, i) => {
      if (bar) {
        // Map 0-255 frequency value to 4px-48px height
        const height = Math.max(4, (dataArray[i] / 255) * 48);
        bar.style.height = `${height}px`;
      }
    });

    if (!audioRef.current.paused) {
      animationRef.current = requestAnimationFrame(drawVisualizer);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      animationRef.current = requestAnimationFrame(drawVisualizer);
    } else {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      // Reset bars gently
      barsRef.current.forEach(bar => {
        if (bar) bar.style.height = '4px';
      });
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (!audioContextRef.current) {
        initAudio();
      }
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleProgressClick = (e) => {
    if (audioRef.current && duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      audioRef.current.currentTime = percent * duration;
    }
  };

  const formatTime = (time) => {
    if (!time) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <section
      id="sound"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-dark py-20 md:py-32 overflow-hidden flex items-center"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-black-pure border border-kawasaki-green/30 flex items-center justify-center relative group">
              <img 
                src={`${import.meta.env.BASE_URL}pictures 2/motor.jpg`} 
                alt="Motor H2R" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black-pure/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Audio Player */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-md-display text-white-pure font-display font-extrabold mb-2">
                SONIDO DEL MOTOR
              </h2>
              <p className="text-gray-400 font-body">
                Experimenta la potencia bruta del motor sobrealimentado. Una sinfonía de excelencia en ingeniería.
              </p>
            </div>

            {/* Audio Element */}
            <audio
              ref={audioRef}
              src={`${import.meta.env.BASE_URL}audio/audio.mp4`}
              crossOrigin="anonymous"
            />

            {/* Player */}
            <div className="bg-gradient-to-br from-black-pure to-black-dark border border-kawasaki-green/30 rounded-2xl p-8 space-y-6">
              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="w-20 h-20 bg-kawasaki-green text-black-pure rounded-full flex items-center justify-center mx-auto hover:shadow-lg hover:shadow-kawasaki-green/50 transition-all"
              >
                {isPlaying ? (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </motion.button>

              {/* Progress Bar */}
              <div className="space-y-2">
                <motion.div
                  onClick={handleProgressClick}
                  className="h-1.5 bg-black-dark rounded-full cursor-pointer group relative flex items-center"
                  whileHover={{ height: 6 }}
                >
                  <motion.div
                    className="h-full bg-kawasaki-green rounded-full relative"
                    style={{
                      width: duration ? `${(currentTime / duration) * 100}%` : '0%',
                    }}
                  >
                    {/* Bolita de reproducción */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 md:w-4 md:h-4 bg-white-pure rounded-full border-2 border-kawasaki-green shadow-[0_0_8px_rgba(105,190,40,0.8)] transition-transform group-hover:scale-125" />
                  </motion.div>
                </motion.div>
                <div className="flex justify-between text-xs text-gray-400 font-body">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Visualizer */}
              <div className="h-16 bg-black-pure rounded-lg p-4 flex items-end gap-[3px] md:gap-1 justify-center overflow-hidden border border-kawasaki-green/10 shadow-inner">
                {Array.from({ length: 32 }).map((_, i) => (
                  <div
                    key={i}
                    ref={(el) => (barsRef.current[i] = el)}
                    className="w-1.5 md:w-2 bg-kawasaki-green rounded-t-sm shadow-[0_0_8px_rgba(105,190,40,0.6)] transition-all duration-75"
                    style={{ height: '4px' }}
                  />
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-kawasaki-green/30 rounded-lg p-4">
                <p className="text-kawasaki-green font-display font-bold text-sm mb-1">POTENCIA</p>
                <p className="text-gray-400 text-xs font-body">326 CV @ 14,000 RPM</p>
              </div>
              <div className="border border-kawasaki-green/30 rounded-lg p-4">
                <p className="text-kawasaki-green font-display font-bold text-sm mb-1">TORQUE</p>
                <p className="text-gray-400 text-xs font-body">Sobrealimentado de 998cc</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
