const pricingPlans = [
  {
    name: "Basic Construction",
    price: "5,000",
    duration: "/sq.ft",
    features: [
      "Basic Architectural Design",
      "Standard Building Materials",
      "Foundation Construction",
      "Brick Wall Construction",
      "Basic Electrical Work",
      "Basic Plumbing System",
    ],
    unavailable: [
      "Interior Design",
      "Smart Home Installation",
    ],
  },

  {
    name: "Standard Construction",
    price: "7,000",
    duration: "/sq.ft",
    features: [
      "Modern Architectural Design",
      "Quality Building Materials",
      "Strong Foundation Work",
      "Complete Brick Work",
      "Electrical & Plumbing Setup",
      "Professional Site Supervision",
    ],
    unavailable: [
      "Luxury Interior Design",
      "Smart Home System",
    ],
  },

  {
    name: "Residential Package",
    price: "8,500",
    duration: "/sq.ft",
    features: [
      "Custom House Design",
      "Premium Building Materials",
      "Foundation & Structural Work",
      "Complete Electrical Installation",
      "Modern Plumbing System",
      "Bedroom & Kitchen Design",
    ],
    unavailable: [
      "Swimming Pool Construction",
      "Luxury Landscaping",
    ],
  },

  {
    name: "Commercial Package",
    price: "10,000",
    duration: "/sq.ft",
    features: [
      "Commercial Building Design",
      "High-Strength Construction",
      "Structural Engineering",
      "Fire Safety Installation",
      "Complete Electrical System",
      "Professional Project Management",
    ],
    unavailable: [
      "Smart Building Automation",
      "Advanced Security System",
    ],
  },

  {
    name: "Interior Design",
    price: "2,500",
    duration: "/sq.ft",
    features: [
      "Modern Interior Planning",
      "Living Room Decoration",
      "Bedroom Interior Design",
      "Kitchen Cabinet Installation",
      "Lighting Design",
      "Premium Wall Decoration",
    ],
    unavailable: [
      "Exterior Landscape Design",
      "Structural Construction",
    ],
  },

  {
    name: "Renovation Package",
    price: "3,500",
    duration: "/sq.ft",
    features: [
      "Building Renovation Planning",
      "Wall Repair & Repainting",
      "Floor & Tile Replacement",
      "Bathroom Renovation",
      "Electrical System Upgrade",
      "Plumbing System Repair",
    ],
    unavailable: [
      "New Building Foundation",
      "Complete Structural Design",
    ],
  },

  {
    name: "Premium Construction",
    price: "12,000",
    duration: "/sq.ft",
    features: [
      "Luxury Architectural Design",
      "Premium Construction Materials",
      "Advanced Structural Engineering",
      "Luxury Interior Design",
      "Smart Home Installation",
      "24/7 Project Supervision",
      "Modern Security System",
      "Landscape Design",
    ],
    unavailable: [],
  },

  {
    name: "Complete Turnkey Project",
    price: "15,000",
    duration: "/sq.ft",
    features: [
      "Complete Architectural Planning",
      "Structural & Foundation Work",
      "Premium Construction Materials",
      "Electrical & Plumbing Installation",
      "Complete Interior & Exterior Design",
      "Smart Home Automation",
      "Landscape & Garden Design",
      "Final Quality Inspection",
    ],
    unavailable: [],
  },
];

export default function Price() {
  return (
    <section className="min-h-screen bg-gray-800 px-6 py-16">

      {/* Heading */}
      <div className="text-center mb-12">

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Our Construction Packages
        </h1>

        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Discover our professional building and construction packages.
          Choose the right solution for your residential or commercial project.
        </p>

      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {pricingPlans.map((plan, index) => (

          <div
            key={index}
            className="w-full p-6 bg-gray-100 border border-gray-300 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300 flex flex-col"
          >

            {/* Plan Name */}
            <h5 className="mb-4 text-xl font-bold text-gray-800">
              {plan.name}
            </h5>

            {/* Price */}
            <div className="flex items-baseline text-gray-900">

              <span className="text-4xl font-extrabold tracking-tight">
                ৳{plan.price}
              </span>

              <span className="ms-2 font-medium text-gray-500">
                {plan.duration}
              </span>

            </div>

            {/* Features */}
            <ul className="space-y-4 my-8 flex-grow">

              {plan.features.map((feature, featureIndex) => (

                <li
                  key={featureIndex}
                  className="flex items-start gap-2"
                >

                  <svg
                    className="w-5 h-5 shrink-0 text-green-600 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="m5 12 4 4L19 6"
                    />
                  </svg>

                  <span className="text-sm text-gray-700">
                    {feature}
                  </span>

                </li>

              ))}

              {plan.unavailable.map((feature, featureIndex) => (

                <li
                  key={featureIndex}
                  className="flex items-start gap-2 line-through text-gray-400"
                >

                  <svg
                    className="w-5 h-5 shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="m6 6 12 12M18 6 6 18"
                    />
                  </svg>

                  <span className="text-sm">
                    {feature}
                  </span>

                </li>

              ))}

            </ul>

            {/* Button */}
            <button
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-3 transition duration-300"
            >
              Choose Package
            </button>

          </div>

        ))}

      </div>

      {/* Bottom Note */}
      <div className="text-center mt-12">

        <p className="text-gray-300 text-sm">
          * Prices are illustrative estimates. Actual costs depend on
          location, materials, design and project requirements.
        </p>

        <p className="text-gray-400 text-sm mt-2">
          Contact our team for a customized construction quotation.
        </p>

      </div>

    </section>
  );
}