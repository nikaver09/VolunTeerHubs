import InteractiveGlobe from "./components/InteractiveGlobe";

export default function Home() {
  return (
    // 1. Changed to pure bg-black and neutral text
    <main className="min-h-screen bg-black text-neutral-300 font-sans antialiased relative overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      
      <InteractiveGlobe />

      {/* 2. Darker, moodier gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-tr from-black/90 via-black/50 to-neutral-950/80 pointer-events-none z-1" />

      <div className="relative z-10 w-full min-h-screen flex flex-col">
        
        {/* Navigation Bar - Changed to a highly transparent black backdrop */}
        <nav className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-md bg-black/20 border-b border-white/5 sticky top-0">
          <h1 className="text-2xl font-bold tracking-tighter text-emerald-500">
            VolunTeerHub.
          </h1>
          <div className="space-x-4 hidden md:block">
            <a href="#" className="font-medium text-neutral-400 hover:text-emerald-500 transition-colors">Opportunities</a>
            <a href="#" className="font-medium text-neutral-400 hover:text-emerald-500 transition-colors">Organizations</a>
          </div>
          <button className="bg-white text-black px-5 py-2 rounded-full hover:bg-neutral-200 transition-all shadow-md font-semibold text-sm">
            Sign Up
          </button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-12 md:py-32 flex flex-col items-center md:items-start justify-center flex-grow w-full min-h-[80vh]">
          
          <div className="max-w-2xl space-y-8 text-center md:text-left">
            {/* 3. Pure white headings for maximum contrast */}
            <h2 className="text-5xl md:text-8xl font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-md">
              Connect. <br />
              Contribute. <span className="text-emerald-500 drop-shadow-emerald">Change.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-neutral-400 max-w-lg mx-auto md:mx-0 leading-relaxed font-medium">
              Discover volunteer opportunities in your local community and around the globe. Make an impact today with an immersive, seamless experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <button className="bg-emerald-500 text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5">
                Find Opportunities
              </button>
              <button className="bg-neutral-900/50 border border-neutral-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-neutral-800 transition-all backdrop-blur-sm">
                Post a Cause
              </button>
            </div>
          </div>

        </section>
      </div>
    </main>
  );
}