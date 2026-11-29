const projects = [
  {
    id: 1,
    title: "Modern Skyscraper",
    description: "A beautiful modern skyscraper with innovative architecture.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    id: 2,
    title: "Luxury Apartments",
    description: "Experience luxury living with modern apartment design.",
    image:
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=800",
  },
  {
    id: 3,
    title: "Corporate Building",
    description: "A perfect combination of technology and architecture.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
  },
  {
    id: 4,
    title: "Modern Architecture",
    description: "Beautiful architectural design for modern living.",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800",
  },
  {
    id: 5,
    title: "Residential Complex",
    description: "Comfortable and elegant residential building design.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800",
  },
  {
    id: 6,
    title: "Commercial Tower",
    description: "A premium commercial space for modern businesses.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
  },
];

export default function Card() {
  return (
    <section className="py-16 px-6 bg-gray-100">

      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Building Projects
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore our collection of modern architectural projects
          designed with creativity, quality, and innovation.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project) => (
          <div
            key={project.id}
            className="group relative h-80 rounded-xl overflow-hidden shadow-lg"
          >

            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{
                backgroundImage: `url(${project.image})`,
              }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/65 transition duration-300" />

            {/* Card Content */}
            <div className="relative z-10 h-full flex flex-col justify-end p-6">

              <h3 className="text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-gray-200 text-sm mb-5">
                {project.description}
              </p>

              <button className="w-fit bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition duration-300">
                Explore Project →
              </button>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}