export function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-white py-12 px-[5%]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
        <div>
          <h4 className="text-yellow-600 font-semibold text-lg mb-2">ShriNova Ventures</h4>
          <p>Visit our new premium showroom for the best deals in bathware and lifestyle solutions.</p>
        </div>

        <div>
          <h4 className="text-yellow-600 font-semibold text-lg mb-2">Visit Us</h4>
          <div className="text-lg leading-relaxed">
            9, Aditya Cosmopolitan,<br />
            Near Lakhani Bypass Circle,<br />
            Palda Road, Indore, MP - 452001
          </div>
        </div>

        <div>
          <h4 className="text-yellow-600 font-semibold text-lg mb-4">Contact Us</h4>
          <div className="mb-6">
            <div className="font-bold mb-1">W: Sitaram Patidar</div>
            <a href="tel:9977746991" className="text-yellow-600 hover:text-yellow-500 transition-colors">
              9977746991
            </a>
          </div>
          <div>
            <div className="font-bold mb-1">Shashwat Patidar</div>
            <a href="tel:9893095987" className="text-yellow-600 hover:text-yellow-500 transition-colors">
              9893095987
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
        <p>&copy; 2024 ShriNova Ventures. All rights reserved.</p>
      </div>
    </footer>
  );
}
