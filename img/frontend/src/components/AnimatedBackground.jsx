import React from "react";

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Clash Royale inspired animated elements */}
      
      {/* Floating Crowns */}
      <div className="absolute top-20 left-10 animate-bounce-slow">
        <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full shadow-lg animate-pulse"></div>
      </div>
      
      <div className="absolute top-32 right-16 animate-bounce-slow animation-delay-1000">
        <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg animate-pulse"></div>
      </div>

      {/* Magical Particles */}
      <div className="absolute top-1/4 left-1/4 animate-float">
        <div className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 transform rotate-45 shadow-lg animate-spin-slow"></div>
      </div>

      <div className="absolute top-3/4 right-1/4 animate-float animation-delay-2000">
        <div className="w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-500 transform rotate-45 shadow-lg animate-spin-slow"></div>
      </div>

      {/* Sword/Shield Elements */}
      <div className="absolute top-1/2 left-8 animate-sway">
        <div className="w-12 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-md"></div>
        <div className="w-2 h-8 bg-gradient-to-b from-gray-400 to-gray-600 rounded-full mx-auto shadow-md"></div>
      </div>

      <div className="absolute bottom-1/4 right-12 animate-sway animation-delay-1500">
        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-lg transform rotate-12"></div>
      </div>

      {/* Lightning Effects */}
      <div className="absolute top-16 left-1/3 animate-flash">
        <div className="w-1 h-16 bg-gradient-to-b from-yellow-300 via-yellow-500 to-transparent shadow-lg transform rotate-12"></div>
      </div>

      <div className="absolute bottom-20 left-1/2 animate-flash animation-delay-3000">
        <div className="w-1 h-12 bg-gradient-to-b from-purple-300 via-purple-500 to-transparent shadow-lg transform -rotate-12"></div>
      </div>

      {/* Gem-like Elements */}
      <div className="absolute top-2/3 left-16 animate-sparkle">
        <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-purple-600 transform rotate-45 shadow-lg"></div>
      </div>

      <div className="absolute top-1/3 right-20 animate-sparkle animation-delay-2500">
        <div className="w-4 h-4 bg-gradient-to-br from-emerald-400 to-teal-600 transform rotate-45 shadow-lg"></div>
      </div>

      {/* Circular Magic Rings */}
      <div className="absolute bottom-1/3 left-1/3 animate-spin-slow">
        <div className="w-20 h-20 border-2 border-blue-500/30 rounded-full"></div>
        <div className="absolute inset-2 w-16 h-16 border-2 border-purple-500/20 rounded-full animate-spin-reverse"></div>
      </div>

      <div className="absolute top-1/5 right-1/3 animate-spin-slow animation-delay-4000">
        <div className="w-16 h-16 border-2 border-cyan-500/30 rounded-full"></div>
        <div className="absolute inset-2 w-12 h-12 border-2 border-teal-500/20 rounded-full animate-spin-reverse"></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute bottom-1/4 right-1/4 animate-float-slow">
        <div className="w-8 h-8 bg-gradient-radial from-blue-400/60 to-blue-800/20 rounded-full blur-sm"></div>
      </div>

      <div className="absolute top-1/2 right-16 animate-float-slow animation-delay-1500">
        <div className="w-6 h-6 bg-gradient-radial from-purple-400/60 to-purple-800/20 rounded-full blur-sm"></div>
      </div>

      {/* Battle Arena Lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent"></div>
      </div>
    </div>
  );
};

export default AnimatedBackground;