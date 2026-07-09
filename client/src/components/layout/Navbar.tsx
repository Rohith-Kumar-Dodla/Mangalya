const Navbar = () => {
  return (
    <header className="w-full bg-[#FFF9F4]">
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">
        {/* Logo */}
        <div>
          <h1 className="text-5xl font-serif font-bold tracking-wide text-[#7B1E3A]">
            MANGALYA
          </h1>
          <p className="text-sm text-[#7B1E3A]/80">
            Your Complete Wedding Planning Companion
          </p>
        </div>

        {/* Navigation */}
        <ul className="hidden gap-10 text-lg font-medium text-[#2E211C] lg:flex">
          <li className="cursor-pointer text-[#7B1E3A]">Home</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Features</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Vendors</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Pricing</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Inspiration</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Blog</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">About</li>
          <li className="cursor-pointer hover:text-[#7B1E3A]">Contact</li>
        </ul>

        {/* CTA */}
        <button className="rounded-xl bg-[#7B1E3A] px-8 py-4 font-semibold text-white shadow-lg shadow-[#7B1E3A]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#5b132a] hover:shadow-xl">
  Get Started <span className="ml-1">→</span>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;