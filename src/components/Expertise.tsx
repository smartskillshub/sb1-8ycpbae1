import { Droplet, Leaf, Wrench, Flame, Filter, UtensilsCrossed, Settings, Waves } from 'lucide-react';
import { ExpertiseCard } from './ExpertiseCard';

const expertiseData = [
  {
    title: 'Bathware',
    items: ['Faucets & Mixers', 'Shower Systems', 'Sanitaryware'],
    icon: <Droplet size={32} />,
  },
  {
    title: 'Wellness',
    items: ['Whirlpools & Spas', 'Steam & Saunas'],
    icon: <Leaf size={32} />,
  },
  {
    title: 'Plumbing Solutions',
    items: ['CPVC, UPVC & PVC Pipes', 'Valves & Fittings'],
    icon: <Wrench size={32} />,
  },
  {
    title: 'Heating Solutions',
    items: ['Heat Pumps', 'Water Heaters'],
    icon: <Flame size={32} />,
  },
  {
    title: 'Water Solutions',
    items: ['Water Softeners', 'Purifiers & Filters', 'RO Plants'],
    icon: <Filter size={32} />,
  },
  {
    title: 'Kitchen Solutions',
    items: ['Kitchen Sinks', 'Chimneys & Hobs', 'Built-in Appliances'],
    icon: <UtensilsCrossed size={32} />,
  },
  {
    title: 'Accessories',
    items: ['Bathroom Accessories', 'Kitchen Accessories'],
    icon: <Settings size={32} />,
  },
  {
    title: 'Outdoor & Specialty',
    items: ['Fountains', 'Swimming Pools'],
    icon: <Waves size={32} />,
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="py-16 px-[5%]">
      <h2 className="text-4xl text-center text-slate-900 font-bold mb-12 relative pb-4">
        Our Expertise
        <span className="block w-16 h-1 bg-yellow-600 mx-auto mt-2"></span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {expertiseData.map((item, index) => (
          <ExpertiseCard key={index} title={item.title} items={item.items} icon={item.icon} />
        ))}
      </div>
    </section>
  );
}
