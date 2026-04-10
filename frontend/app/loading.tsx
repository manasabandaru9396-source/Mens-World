export default function Loading() {
  return (
    <div className="min-h-screen bg-royal-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-royal-gold/30 border-t-royal-gold rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white/60">Loading...</p>
      </div>
    </div>
  );
}
