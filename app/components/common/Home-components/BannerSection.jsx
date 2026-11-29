
   
        export default function BannerSection() {
  return (
    <section
      className="relative min-h-[50vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=85')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">

        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Build Your Future With Us
        </h1>

        <p className="text-gray-200 text-base md:text-xl mb-8">
          Discover modern architecture and innovative building solutions.
          We create spaces that inspire people and shape the future.
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300">
          Explore More
        </button>

      </div>
    </section>
  );
}
