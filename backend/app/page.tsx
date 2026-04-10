'use client';

export default function BackendHome() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-8 font-sans">
      <div className="max-w-md text-center border border-[#d4af37]/30 p-12 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] shadow-2xl">
        <h1 className="text-4xl font-serif font-bold mb-4 gold-gradient">Men&apos;s World</h1>
        <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-8"></div>
        <p className="text-[#d4af37] uppercase tracking-widest text-sm mb-6 font-semibold">Backend API System</p>
        <p className="text-white/60 leading-relaxed mb-8">
          The API server is running successfully on port <span className="text-[#d4af37]">3000</span>.
        </p>
        <div className="space-y-4">
          <a 
            href="http://localhost:3001" 
            className="block px-8 py-3 bg-[#d4af37] text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
          >
            Launch Frontend Interface
          </a>
          <p className="text-xs text-white/30 italic">Redirecting to port 3001 recommended</p>
        </div>
      </div>
      <style jsx global>{`
        .gold-gradient {
          background: linear-gradient(135deg, #d4af37 0%, #f4d03f 50%, #b8860b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}
