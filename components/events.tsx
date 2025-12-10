export default function Events() {
  const events = [
    {
      id: 1,
      name: 'Summer Music Festival 2024',
      date: 'July 15-17, 2024',
      location: 'Central Park, NYC',
      image: '/summer-music-festival.png',
      attendees: '50K+',
    },
    {
      id: 2,
      name: 'Tech Summit & Innovation Expo',
      date: 'August 22-24, 2024',
      location: 'San Francisco, CA',
      image: '/tech-summit-conference.jpg',
      attendees: '25K+',
    },
    {
      id: 3,
      name: 'Fashion Week Gala',
      date: 'September 5-12, 2024',
      location: 'Paris, France',
      image: '/fashion-week-runway.jpg',
      attendees: '15K+',
    },
    {
      id: 4,
      name: 'Sports Championship Finals',
      date: 'October 1-3, 2024',
      location: 'Miami, FL',
      image: '/sports-championship-event.jpg',
      attendees: '75K+',
    },
  ]

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Upcoming Events
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Discover and manage the most exciting events</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="group bg-card/40 border border-border hover:border-primary/50 rounded-xl overflow-hidden backdrop-blur transition-all duration-500 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)] animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {event.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  📅 {event.date}
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  📍 {event.location}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold">👥 {event.attendees} attending</span>
                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] transition-all">
                    Register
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
