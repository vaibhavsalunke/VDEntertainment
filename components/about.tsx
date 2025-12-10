'use client'

export default function About() {
  return (
    <section className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 py-12 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              About VDEvents
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Crafting Extraordinary Experiences Since 2015
          </p>
        </div>

        {/* Company Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in-up">
            <h3 className="text-3xl font-bold text-foreground mb-6">Our Story</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              VDEvents was founded with a singular vision: to revolutionize the entertainment and event management industry. What started as a passionate team of three has grown into a powerhouse organization managing hundreds of world-class events annually.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              We believe that every event tells a story, and every story deserves to be unforgettable. From intimate celebrity gatherings to massive concert productions featuring international superstars, we've consistently delivered experiences that transcend expectations and create lasting memories.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our team of experienced professionals combines creativity, precision, and passion to ensure every detail is perfect. We're not just event managers—we're dream architects dedicated to bringing your vision to life.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden border border-border animate-fade-in-up group">
            <img
              src="/professional-event-management-team.jpg"
              alt="EventFlow Team"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 group-hover:opacity-0 transition-opacity duration-300" />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card border border-border rounded-lg p-8 animate-fade-in-up hover:border-primary/50 transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To create transformative entertainment experiences that bring people together, inspire creativity, and establish lasting connections through world-class event management, celebrity partnerships, and premium entertainment services.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-8 animate-fade-in-up hover:border-primary/50 transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the globally recognized leader in premium entertainment management, setting industry standards for innovation, excellence, and customer satisfaction while building a legacy of unforgettable moments that define generations.
            </p>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-card border border-border rounded-lg p-6 text-center animate-fade-in-up">
            <h4 className="text-3xl font-bold text-primary mb-2">500+</h4>
            <p className="text-muted-foreground">Events Managed</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center animate-fade-in-up">
            <h4 className="text-3xl font-bold text-primary mb-2">250+</h4>
            <p className="text-muted-foreground">Celebrity Partners</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center animate-fade-in-up">
            <h4 className="text-3xl font-bold text-primary mb-2">10+</h4>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center animate-fade-in-up">
            <h4 className="text-3xl font-bold text-primary mb-2">50+</h4>
            <p className="text-muted-foreground">Team Members</p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Excellence</h4>
              <p className="text-muted-foreground">We pursue perfection in every detail, ensuring world-class quality in everything we do.</p>
            </div>

            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Innovation</h4>
              <p className="text-muted-foreground">We constantly push boundaries and embrace new technologies to create cutting-edge experiences.</p>
            </div>

            <div className="text-center animate-fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Integrity</h4>
              <p className="text-muted-foreground">Trust and transparency guide every relationship and interaction with our clients and partners.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
