'use client'

import { useState } from 'react'

export default function Gallery() {
  const photos = [
    { id: 1, image: '/luxury-event-gala-dinner.jpg', title: 'Luxury Gala Evening' },
    { id: 2, image: '/concert-stage-lights.png', title: 'Concert Performance' },
    { id: 3, image: '/event.jpeg', title: 'Celebrity Event' },
    { id: 4, image: '/fashionEvent.jpeg', title: 'Fashion Showcase' },
    { id: 5, image: '/corporateEvent.jpeg', title: 'Corporate Gala' },
    { id: 6, image: '/outdoor-music-festival-stage.jpg', title: 'Music Festival' },
    { id: 7, image: '/wedding-ceremony-elegant.jpg', title: 'Wedding Ceremony' },
    { id: 8, image: '/nightclub-event-party.jpg', title: 'Club Event' },
    { id: 9, image: '/award-show-stage-performance.jpg', title: 'Awards Night' },
    { id: 10, image: '/product-launch-event.png', title: 'Product Launch' },
    { id: 11, image: '/celebrity-meet-and-greet.jpg', title: 'Celebrity Meet' },
    { id: 12, image: '/concert-arena-full-crowd.jpg', title: 'Arena Concert' },
    { id: 13, image: '/fashion-week-event.jpg', title: 'Fashion Week' },
    { id: 14, image: '/charity-gala.png', title: 'Charity Gala' },
    { id: 15, image: '/festivalCrowdEvent.jpeg', title: 'Festival Crowd' },
    { id: 16, image: '/exclusive-dinner-event.jpg', title: 'Exclusive Dinner' },
    { id: 17, image: '/concert-band-performance.jpg', title: 'Band Performance' },
    { id: 18, image: '/model-portfolio-shoot.jpg', title: 'Portfolio Shoot' },
    { id: 19, image: '/grand-opening-ceremony.jpg', title: 'Grand Opening' },
    { id: 20, image: '/celebrity-red-carpet-premiere.jpg', title: 'Movie Premiere' },
  ]

  return (
    <section className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 py-12 bg-background">
      <div className="max-w-full mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Photo Gallery
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our collection of memorable events and moments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-4">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="animate-fade-in-up group overflow-hidden rounded-lg border border-primary/30 bg-card hover:border-primary hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={photo.image || "/placeholder.svg"}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-start p-4">
                  <h3 className="text-white font-semibold text-sm">{photo.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {photo.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
