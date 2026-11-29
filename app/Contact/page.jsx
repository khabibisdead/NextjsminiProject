import Link from "next/link";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gray-800 flex items-center justify-center px-6 py-16">

      <div className="max-w-5xl w-full bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-blue-600 text-white text-center py-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Contact Us
          </h1>

          <p className="text-blue-100 text-lg">
           
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8 md:p-12">

          {/* Personal Information */}
          <div className="flex flex-col justify-center">

            <h2 className="text-3xl font-bold text-white mb-6">
              About Me
            </h2>

            <h3 className="text-2xl font-semibold text-blue-400 mb-2">
              Noman Al Sabid
            </h3>

            <p className="text-gray-300 text-lg mb-6">
              Chief of the Company
            </p>

            <p className="text-gray-400 leading-7 mb-6">
              I am Noman Al Sabid, currently a 3rd-year Computer Science
              and Engineering student at Rajshahi University of Engineering
              & Technology (RUET). I am passionate about technology,
              software development, and building innovative digital solutions.
            </p>

            <div className="space-y-4">

              <div>
                <h4 className="text-white font-semibold">
                  University
                </h4>

                <p className="text-gray-400">
                  Rajshahi University of Engineering & Technology
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Department
                </h4>

                <p className="text-gray-400">
                  Computer Science & Engineering (CSE)
                </p>
              </div>

              <div>
                <h4 className="text-white font-semibold">
                  Academic Year
                </h4>

                <p className="text-gray-400">
                  3rd Year
                </p>
              </div>

            </div>

          </div>

          {/* Contact Information */}
          <div className="bg-gray-800 rounded-xl p-8 flex flex-col justify-center">

            <h2 className="text-3xl font-bold text-white mb-8">
              Get In Touch
            </h2>

            {/* Email */}
            <div className="mb-8">

              <div className="flex items-center gap-4 mb-3">

                <div className="bg-blue-600 p-3 rounded-lg">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l9 6 9-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"
                    />
                  </svg>
                </div>

                <h3 className="text-xl font-semibold text-white">
                  Email Address
                </h3>

              </div>

              <a
                href="mailto:nomanalsabid@gmail.com"
                className="text-blue-400 hover:text-blue-300 break-all"
              >
                nomanalsabid@gmail.com
              </a>

            </div>

            {/* Position */}
            <div className="mb-8">

              <h3 className="text-xl font-semibold text-white mb-2">
                Position
              </h3>

              <p className="text-gray-400">
                Chief of the Company
              </p>

            </div>

            {/* University */}
            <div className="mb-8">

              <h3 className="text-xl font-semibold text-white mb-2">
                Education
              </h3>

              <p className="text-gray-400">
                CSE Student at RUET
              </p>

            </div>

            {/* Contact Button */}
            <a
              href="mailto:nomanalsabid@gmail.com"
              className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Send Me an Email
            </a>

          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-gray-700 text-center py-6">
          <p className="text-gray-400 text-sm">
            © 2026 Noman Al Sabid. All Rights Reserved.
          </p>
        </div>

      </div>

    </section>
  );
}