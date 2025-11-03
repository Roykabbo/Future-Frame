"use client";

import Link from "next/link";
import { useEffect, useState, useMemo } from "react";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [particles, setParticles] = useState<Array<{left: number, top: number, delay: number, duration: number}>>([]);

  useEffect(() => {
    setIsLoaded(true);
    // Generate particles only on client side
    setParticles(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen bg-[#1a1a1a] overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center">
        {/* Hero Section */}
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            FUTURE FRAME
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 max-w-2xl mx-auto">
            Executive. Futuristic. Powerful.
          </p>
        </div>

        {/* Glassmorphism cards */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full max-w-5xl transition-all duration-1000 delay-200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {[
            { 
              title: "Innovation", 
              points: [
                "AI Avatar interviewers tailored to your role",
                "Real-time multi-modal analysis (speech + facial)",
                "Culturally-aware AI for Bangladesh job market",
                "Facial expression & communication pattern tracking",
                "Beyond transcript—analyzes confidence & engagement"
              ]
            },
            { 
              title: "Power", 
               points: [
                "Personalized Improvement Plans (PIP)",
                "Detailed feedback reports with model answers",
                "Structured weakness analysis",
                "Real-time content & communication evaluation",
                "24/7 personal career coach available"
              ]
            },
            { 
              title: "Vision", 
               points: [
                "Democratizing job preparation for all",
                "Accessible interview practice anytime, anywhere",
                "Breaks barriers of traditional coaching",
                "Scalable solution for millions of job seekers",
                "Strengthening the overall talent ecosystem"
              ]
            }
          ].map((card, index) => (
            <div
              key={index}
              className="backdrop-blur-xl bg-white/5 border border-cyan-500/20 rounded-2xl p-8 hover:bg-white/10 hover:border-cyan-500/40 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">{card.title}</h3>
              <ul className="space-y-2">
                {card.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                    <span className="text-cyan-400 mt-1">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Login Button */}
        <Link
          href="/auth"
          className={`group relative px-12 py-5 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full font-semibold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_40px_rgba(0,255,255,0.5)] ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ 
            transitionDelay: "400ms",
            animation: "glow 2s ease-in-out infinite"
          }}
        >
          <span className="relative z-10">LOGIN</span>
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </Link>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animation: `float ${particle.duration}s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
