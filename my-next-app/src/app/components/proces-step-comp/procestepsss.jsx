import Image from 'next/image';
import ProcessStep from "../process-step/processstep";
import eye from "../../../../assests/banners/EYE.png";
import sword from "../../../../assests/banners/SWORD.png";
import Up from "../../../../assests/banners/UP.png";
import Cube from "../../../../assests/banners/CUBEE.png"


const steps = [
  {
    icon: eye,
    title: 'Discover',
    description:
      'We begin by understanding your business, market, and goals through detailed research and analysis.',
  },
  {
    icon: sword,
    title: 'Design & Build',
    description:
      'Our team crafts intuitive designs and develops scalable solutions that align with your vision.',
  },
  {
    icon: Up,
    title: 'Optimize & Grow',
    description:
      'Post-launch, we continuously refine and market your solution to maximize growth and ROI.',
  },
];

export default function ProcessSteps() {
  return (
    <section className="w-full">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left Side */}
        <div className="bg-pink-500 text-white w-full lg:w-1/2 py-16 px-8 relative overflow-hidden flex flex-col justify-center"
        style={{
           
            height:'835px',
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
        }}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
          style={{
            width:'523px',
            height:'486px',
            fontSize:'64px'
          }}>
            A Proven 3 <br></br>Step Process to <br></br> Deliver<br></br> Impactful<br></br> Results <br></br>
            <button className="mt-4 bg-white text-pink-600 px-6 py-3 rounded-full font-semibold text-sm shadow-md hover:bg-gray-100 transition"
          style={{
            width:'303px',
            height:'62px'
          }}>
            See Our Process in Action
          </button>
          </h2>
        

          {/* Decorative Cube Image */}
          <div className="absolute bottom-0 right-0 w-40 sm:w-48 md:w-56 lg:w-64 aspect-square translate-y-1/3 pointer-events-none">
            <Image
              src={Cube}
              alt="Decorative cube"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-neutral-900 w-full lg:w-1/2 py-16 px-8 flex flex-col justify-center">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
