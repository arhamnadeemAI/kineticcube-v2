import Image from 'next/image';

export default function ProcessStep({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4 mb-8">
      <div className="w-10 h-10 shrink-0 relative">
        <Image src={icon} alt={title} fill className="object-contain" />
      </div>
      <div>
        <h4 className="text-white font-semibold text-lg mb-1">{title}</h4>
        <p className="text-gray-300 text-sm">{description}</p>
      </div>
    </div>
  );
}
