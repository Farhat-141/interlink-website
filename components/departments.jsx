const DEPARTMENTS = [
  {
    name: "Software Engineering",
    description: "Build applications, learn coding, and master modern development practices.",
    icon: "💻",
  },
  {
    name: "Electronics",
    description: "Explore circuits, microcontrollers, and embedded systems.",
    icon: "⚡",
  },
  {
    name: "Art & Design",
    description: "Express creativity through digital art, graphics, and design.",
    icon: "🎨",
  },
  {
    name: "Books & Writing",
    description: "Share stories, analyze literature, and develop your writing voice.",
    icon: "📖",
  },
  {
    name: "Language Practice",
    description: "Learn new languages and connect with people worldwide.",
    icon: "🌍",
  },
]

export function Departments() {
  return (
    <section id="departments" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">Our Departments</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose your passion or explore multiple departments to expand your horizons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.name}
              className="group p-8 rounded-lg border border-border bg-card hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">{dept.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {dept.name}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{dept.description}</p>
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="inline-flex items-center text-primary font-semibold text-sm">Learn more →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
