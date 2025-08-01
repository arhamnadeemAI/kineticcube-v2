import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

export default function TestimonialCard({ avatar, name, role, content }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md w-full max-w-sm"
    style={{
      height:'300px'
    }}>
      <div className="flex items-center gap-4 mb-4">
        <Image
          src={avatar}
          alt={name}
          width={48}
          height={48}
          className="rounded-full object-cover"
        />
        <div>
          <h4 className="text-sm font-bold">{name}</h4>
          <p className="text-xs text-gray-500">{role}</p>
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon
                key={i}
                icon={faStar}
                className="text-yellow-400 w-4 h-4"
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-500">{content}</p>
    </div>
  );
}
