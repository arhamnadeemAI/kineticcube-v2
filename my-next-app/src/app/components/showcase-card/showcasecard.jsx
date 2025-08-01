import Image from 'next/image';

export default function ShowcaseCard({ image, title, description, borderColor = 'border-t-yellow-500' }) {
  return (
    <div className={`bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:-translate-y-1 duration-300`}
    style={{
        borderRadius:'52px',
        height:'700px',
        width:'550px',
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-between',
        alignItems:'center'
    }}>
      <div className="relative w-full h-48"
       style={{
        width:'550px',
        height:'450px'
      }}>
        <Image src={image} alt={title} layout="fill" objectFit="cover"
         />
      </div>
      <div className="p-5" style={{
        height:'213px',
        width:'550'
      }}>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
