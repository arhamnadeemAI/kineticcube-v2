import ShowcaseCard from "../showcase-card/showcasecard";
import port1 from "../../../../assests/banners/portfolio.png"

const projects = [
  {
    image: port1,
    title: 'Bisko Packaging & Social Media',
    description:
      "Crafting vibrant, eye-catching packaging and dynamic social media content for Bisko that drives brand recognition and engagement. Our designs ensure Bisko’s products stand out on shelves and online.",
    borderColor: 'border-t-blue-500',
  },
  {
    image: port1,
    title: 'OHM Website + Rebranding + Packaging',
    description:
      "A comprehensive brand overhaul for OHM including website redesign, refreshed branding, and innovative packaging solutions that elevate their market presence and customer experience.",
    borderColor: 'border-t-yellow-400',
  },
  {
    image: port1,
    title: 'UPA Mobile App',
    description:
      "Designed and developed a seamless mobile app experience for UPA, combining intuitive navigation with powerful features to connect users effortlessly on the go.",
    borderColor: 'border-t-blue-700',
  },
  {
    image: port1,
    title: 'Portal Screen',
    description:
      "Developed a sleek and user-friendly portal interface that simplifies access to essential tools and data, enhancing productivity and user satisfaction.",
    borderColor: 'border-t-orange-400',
  },
];

export default function LatestProjects() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-left"
        style={{borderBottom: '3px solid #fce46d', paddingBottom: '10px',
            width:'616px', fontSize:'48px'
        }}>
          Some of our latest projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ShowcaseCard key={index} {...project} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
        <button className="px-6 py-3 bg-white text-green-600 rounded-full font-semibold text-lg shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_16px_rgba(0,128,0,0.5)] hover:bg-green-50 transition">
  Browse Our Full Portfolio
</button>


        </div>
      </div>
    </section>
  );
}
