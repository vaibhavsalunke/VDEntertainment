export default function Celebrities() {
  const celebrities = [
    {
      id: 1,
      name: 'Alexandra Morgan',
      title: 'Pop Icon',
      image: '/celebrity-singer.jpg',
      followers: '5.2M',
      specialty: 'Music & Entertainment',
    },
    {
      id: 2,
      name: 'James Rivera',
      title: 'Hollywood Star',
      image: '/celebrity-actor.jpg',
      followers: '3.8M',
      specialty: 'Acting & Film',
    },
    {
      id: 3,
      name: 'Sophia Chen',
      title: 'Fashion Designer',
      image: '/fashion-designer-sketching.png',
      followers: '2.1M',
      specialty: 'Fashion & Style',
    },
    {
      id: 4,
      name: 'Marcus Williams',
      title: 'Sports Legend',
      image: '/sports-athlete.jpg',
      followers: '4.9M',
      specialty: 'Sports & Fitness',
    },
    {
      id: 5,
      name: 'Elena Rodriguez',
      title: 'DJ & Producer',
      image: '/dj-music-producer.jpg',
      followers: '1.8M',
      specialty: 'Music Production',
    },
    {
      id: 6,
      name: 'David Liu',
      title: 'Tech Influencer',
      image: '/tech-influencer.png',
      followers: '2.5M',
      specialty: 'Technology & Innovation',
    },
  ]

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Celebrity Management
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Connect with top talent and influencers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {celebrities.map((celeb, index) => (
            <div
              key={celeb.id}
              className="group relative bg-card/40 border border-border rounded-lg overflow-hidden backdrop-blur hover:border-secondary/50 transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={celeb.image || "/placeholder.svg"}
                  alt={celeb.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="w-full p-4 space-y-2">
                  <p className="text-sm text-primary font-semibold">{celeb.specialty}</p>
                  <button className="w-full py-2 bg-secondary text-secondary-foreground rounded hover:shadow-[0_0_20px_rgba(157,78,221,0.5)] transition-all">
                    Book Now
                  </button>
                </div>
              </div>

              <div className="p-4 relative z-10">
                <h3 className="text-xl font-bold text-foreground mb-1">{celeb.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{celeb.title}</p>
                <p className="text-sm text-primary font-semibold">📊 {celeb.followers} followers</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
