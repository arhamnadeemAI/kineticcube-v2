import Image from 'next/image';

export default function FooterOffice({ flag, country, address, phone }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <div className="w-5 h-5 relative mt-1">
        <Image src={flag} alt={`${country} flag`} fill className="object-contain" />
      </div>
      <div className="text-sm text-gray-700">
        <strong className="block font-semibold">{country} OFFICE:</strong>
        <p className="text-xs">{address}</p>
        <p className="text-xs text-green-600 font-medium">{phone}</p>
      </div>
    </div>
  );
}
