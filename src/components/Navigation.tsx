export function Navigation() {
  return (
    <nav className="sticky top-0 z-1000 bg-white shadow-md">
      <div className="flex justify-between items-center px-[5%] py-4">
        <div className="text-2xl font-bold text-slate-900 uppercase tracking-wider">
          ShriNova <span className="text-yellow-600">Ventures</span>
        </div>
        <div className="flex gap-8">
          <a href="#expertise" className="text-slate-900 font-medium hover:text-yellow-600 transition-colors">
            Expertise
          </a>
          <a href="#brands" className="text-slate-900 font-medium hover:text-yellow-600 transition-colors">
            Brands
          </a>
          <a href="#contact" className="text-slate-900 font-medium hover:text-yellow-600 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
