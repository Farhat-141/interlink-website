import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-2 cursor-pointer">
                <Image
                  src="/images/icon.png"
                  alt="Interlink Logo"
                  width={35}
                  height={10}
                  className="w-auto"
                />
                <span className="text-3xl font-bold text-foreground logo-color">Inter<span className="logo-span-color">link</span></span>
                </div>
            </div>
            <p className="text-sm opacity-75">Connect, create, and collaborate with a vibrant community of makers.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Departments</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Software Engineering
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Electronics
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Art & Design
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Community
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Discord
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm opacity-75">© 2025 Interlink. All rights reserved.</p>
          <div className="flex gap-6 text-sm opacity-75">
            <a href="#" className="hover:opacity-100 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:opacity-100 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
