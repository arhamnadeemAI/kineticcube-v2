import Image from 'next/image';

export default function ProcessStep({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4 mb-8"
    style={{
      display:'flex',
      paddingLeft:'60px',
      paddingRight:'60px'
    }}>
      <div className="w-32 h-32 shrink-0 relative"> {/* 128px x 128px */}
        <Image
          src={icon}
          alt={title}
          fill
          className="object-contain"
        />
      </div>
      <div>
        <h4
          className="text-white font-semibold text-lg mb-1"
          style={{ fontSize: '54px' }}
        >
          {title}
        </h4>
        <p
          className="text-gray-300 text-sm"
          style={{ fontSize: '20px' }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
