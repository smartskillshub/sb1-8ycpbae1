export function Hero() {
  return (
    <header
      className="relative bg-cover bg-center py-24 px-5 text-center text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1584622050111-993a426fbf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <h1 className="text-5xl max-w-3xl mx-auto mb-5 leading-tight font-bold">
        We're Extremely Delighted to Announce Our New Premium Bathware, Plumbing & Lifestyle Solutions Showroom in Indore
      </h1>
      <p className="text-xl mb-5">Your one-stop destination for luxury living and robust engineering.</p>
      <a
        href="#contact"
        className="inline-block bg-yellow-600 text-white px-8 py-3 rounded font-bold hover:bg-yellow-700 transition-colors mt-5"
      >
        Visit Our Showroom
      </a>
    </header>
  );
}
