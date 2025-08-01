import Image from 'next/image';


export default function BlogCard({ image, title, author, date, avt }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden w-full max-w-xs"
    style={{
      width:'33vw',
      height:'40vh'
    }}>
      <div className="relative h-40 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-2">{title}</h3>
        <div className="text-xs text-gray-500 flex items-center justify-between">
          <span> <Image src={avt} alt={title} fill className="object-cover" /></span>
          <span>{author}</span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}
