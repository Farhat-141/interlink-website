import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground flex gap-1">What is
              <Image
                src="/images/icon.png"
                alt="Interlink Logo"
                width={30}
                height={30}
                className="w-auto"
              /> 
               <span className="logo-color">Inter</span><span className="logo-span-color">link</span>?</h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Interlink is a student-led organization dedicated to fostering creativity, innovation, and collaboration
              across multiple disciplines.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Whether you're passionate about software engineering, electronics, art, writing, or languages,
              you'll find your tribe here. We believe in the power of interdisciplinary learning and peer mentorship.
            </p>
            <ul className="space-y-3">
              {["Expert mentorship", "Hands-on projects", "Vibrant community"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:flex">
            <img
              src="/image.png"
              alt="Interlink community"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
