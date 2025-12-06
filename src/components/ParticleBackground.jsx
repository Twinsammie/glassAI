export default function ParticleBackground() {
  // 5 simple floating particles for AI vibe
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-blue-300 opacity-40 blur-sm"
          style={{
            left: `${18 * i + 10}%`,
            top: `${i * 15 + 20}%`,
            animation: `floatParticle ${16 + i * 3}s infinite`,
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}
      <style>
        {`
          @keyframes floatParticle {
            0% { transform: scale(1) translateY(0);}
            50% { transform: scale(1.3) translateY(-30px);}
            100% { transform: scale(1) translateY(0);}
          }
        `}
      </style>
    </div>
  );
}
