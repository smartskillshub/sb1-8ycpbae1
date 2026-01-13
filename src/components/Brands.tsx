import { Droplets, Wrench, Zap, Wind, Lightbulb, UtensilsCrossed } from 'lucide-react';

interface Brand {
  name: string;
  icon: React.ReactNode;
}

const brands: Brand[] = [
  { name: 'Jaquar', icon: <Droplets size={18} /> },
  { name: 'Essco', icon: <Droplets size={18} /> },
  { name: 'Astral', icon: <Wrench size={18} /> },
  { name: 'Carysil', icon: <UtensilsCrossed size={18} /> },
  { name: 'Zero B', icon: <Droplets size={18} /> },
  { name: 'Camanski', icon: <Wind size={18} /> },
  { name: 'Turtle', icon: <Wrench size={18} /> },
  { name: 'DOL', icon: <Droplets size={18} /> },
  { name: 'Vibgyor Water Solutions', icon: <Droplets size={18} /> },
  { name: 'Supremo', icon: <UtensilsCrossed size={18} /> },
  { name: 'Grundfos', icon: <Zap size={18} /> },
  { name: 'Jasper', icon: <UtensilsCrossed size={18} /> },
  { name: 'Ganga Pipes', icon: <Wrench size={18} /> },
  { name: 'Atam', icon: <Wrench size={18} /> },
  { name: 'Hindware', icon: <Droplets size={18} /> },
  { name: 'A.O. Smith', icon: <Lightbulb size={18} /> },
];

export function Brands() {
  return (
    <section id="brands" className="bg-gray-50 py-16 px-[5%]">
      <h2 className="text-4xl text-center text-slate-900 font-bold mb-12 relative pb-4">
        Trusted Brands
        <span className="block w-16 h-1 bg-yellow-600 mx-auto mt-2"></span>
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="bg-white px-5 py-3 rounded-full border border-gray-300 font-semibold text-gray-600 hover:border-yellow-600 hover:text-yellow-600 hover:shadow-md transition-all flex items-center gap-2"
          >
            <span className="text-yellow-600 flex-shrink-0">{brand.icon}</span>
            {brand.name}
          </div>
        ))}
      </div>
    </section>
  );
}
