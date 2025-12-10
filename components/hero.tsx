interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/90" />
      
      {/* Background Elements - Now layered over image */}
      <div className="absolute top-20 left-[-40px] sm:left-10 w-56 sm:w-72 h-56 sm:h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-10 sm:bottom-20 right-[-60px] sm:right-10 w-72 sm:w-96 h-72 sm:h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-glow animation-delay-2000" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Updated Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up leading-tight">
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent block">
            CREATE UNFORGETTABLE
          </span>
          <span className="text-white block mt-1">EXPERIENCES</span>
        </h1>

        {/* Enhanced Description */}
        <p
          className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fade-in-up leading-relaxed"
          style={{ animationDelay: '0.2s' }}
        >
          Premier event, concert, celebrity, and model management services for extraordinary moments.
          <br className="hidden sm:block" />
          <span className="text-primary font-semibold block mt-2">
            Elevate your vision into reality with cutting-edge entertainment solutions.
          </span>
        </p>

        {/* Buttons - mobile friendly */}
        <div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-10 sm:mb-12 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          <button
            onClick={() => setActiveSection('service')}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-300 transform hover:scale-105"
          >
            Explore Events
          </button>
          <button
            onClick={() => setActiveSection('gallery')}
            className="w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-secondary text-white rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(157,78,221,0.5)] transition-all duration-300 transform hover:scale-105 bg-black/20"
          >
            Gallery
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 mt-10 sm:mt-16">
          {[
            { icon: '🎪', label: 'Events', count: '500+' },
            { icon: '⭐', label: 'Celebrities', count: '1K+' },
            { icon: '🎵', label: 'Concerts', count: '300+' },
            { icon: '👗', label: 'Models', count: '2K+' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-card/60 backdrop-blur border border-primary/30 rounded-lg p-4 sm:p-5 hover:border-primary/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.2)] transform hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              <div className="text-3xl mb-1 sm:mb-2">{item.icon}</div>
              <p className="text-xs sm:text-sm text-muted-foreground">{item.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-primary mt-1">{item.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
