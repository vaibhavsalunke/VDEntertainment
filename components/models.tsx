export default function Models() {
  const models = [
    {
      id: 1,
      name: 'Isabella Moretti',
      specialty: 'High Fashion',
      height: "5'10\"",
      image: '/fashion-model-runway.png',
      experience: '8 years',
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      specialty: 'Commercial',
      height: "6'1\"",
      image: '/male-model-professional.jpg',
      experience: '5 years',
    },
    {
      id: 3,
      name: 'Yuki Tanaka',
      specialty: 'Runway',
      height: "5'9\"",
      image: '/asian-fashion-model.jpg',
      experience: '6 years',
    },
    {
      id: 4,
      name: 'Sophie Laurent',
      specialty: 'Editorial',
      height: "5'8\"",
      image: '/editorial-model.jpg',
      experience: '7 years',
    },
    {
      id: 5,
      name: 'Amir Hassan',
      specialty: 'Commercial',
      height: "6'0\"",
      image: '/commercial-model-professional.jpg',
      experience: '4 years',
    },
    {
      id: 6,
      name: 'Petra Schmidt',
      specialty: 'Plus Size',
      height: "5'7\"",
      image: '/plus-size-model.jpg',
      experience: '3 years',
    },
  ]

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Model Portfolio
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Browse and book professional models for your projects</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((model, index) => (
            <div
              key={model.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-lg h-96 mb-4">
                <img
                  src={model.image || "/placeholder.svg"}
                  alt={model.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="w-full bg-gradient-to-t from-background to-transparent p-4">
                    <button className="w-full py-2 bg-gradient-to-r from-primary to-secondary text-foreground rounded hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] transition-all font-semibold">
                      Book Model
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{model.name}</h3>
                <p className="text-sm text-primary font-semibold">{model.specialty}</p>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>📏 Height: {model.height}</p>
                  <p>⭐ Experience: {model.experience}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
