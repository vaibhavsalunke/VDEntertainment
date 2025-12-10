export default function Concerts() {
  const concerts = [
    {
      id: 1,
      title: 'Electric Nights Festival',
      artist: 'Multiple Artists',
      date: 'June 10-12, 2024',
      venue: 'Madison Square Garden',
      image: '/concert-festival-stage.jpg',
      price: '$150 - $500',
    },
    {
      id: 2,
      title: 'World Tour 2024',
      artist: 'The Global Beats',
      date: 'July 22, 2024',
      venue: 'Arena LA',
      image: '/live-concert-performance.png',
      price: '$75 - $250',
    },
    {
      id: 3,
      title: 'Synthwave Experience',
      artist: 'Neon Horizon',
      date: 'August 5, 2024',
      venue: 'Brooklyn Ballroom',
      image: '/electronic-music-concert.png',
      price: '$45 - $150',
    },
  ]

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary/30 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2 animate-pulse-glow" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Concert Showcases
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Experience unforgettable performances</p>
        </div>

        <div className="space-y-8">
          {concerts.map((concert, index) => (
            <div
              key={concert.id}
              className="group bg-card/40 border border-border hover:border-accent/50 rounded-xl overflow-hidden backdrop-blur transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,0,110,0.2)] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="grid md:grid-cols-3 gap-0">
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={concert.image || "/placeholder.svg"}
                    alt={concert.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="md:col-span-2 p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-accent font-semibold mb-2">🎵 {concert.artist}</p>
                    <h3 className="text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                      {concert.title}
                    </h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>📅 {concert.date}</p>
                      <p>🏟️ {concert.venue}</p>
                      <p className="text-primary font-semibold pt-2">💰 {concert.price}</p>
                    </div>
                  </div>

                  <button className="mt-6 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-foreground rounded-lg font-semibold hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all w-fit">
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
