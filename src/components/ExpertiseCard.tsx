interface ExpertiseCardProps {
  title: string;
  items: string[];
  icon: React.ReactNode;
}

export function ExpertiseCard({ title, items, icon }: ExpertiseCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-yellow-600 hover:shadow-md hover:translate-y-[-5px] transition-all">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-yellow-600 text-3xl flex-shrink-0">{icon}</span>
        <h3 className="text-slate-900 font-semibold text-lg mt-0 mb-0">{title}</h3>
      </div>
      <ul className="list-none p-0 space-y-2">
        {items.map((item, index) => (
          <li key={index} className="pb-2 border-b border-gray-200 flex items-start">
            <span className="text-yellow-600 font-bold mr-2">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
