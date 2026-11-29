"use client";

export default function Footer() {
  return (
    <footer className="bg-neutral-primary mt-auto">
      <div className="mx-auto w-full max-w-screen-xl">
        <div className="grid grid-cols-2 gap-8 px-4 py-6 lg:py-8 md:grid-cols-4">

          {/* Company */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
              Company
            </h2>
            <ul className="text-body font-medium">
              {["About", "Careers", "Brand Center", "Blog"].map((item) => (
                <li className="mb-4" key={item}>
                  <a href="#" className="hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Center */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
              Help Center
            </h2>
            <ul className="text-body font-medium">
              {["Discord Server", "Twitter", "Facebook", "Contact Us"].map((item) => (
                <li className="mb-4" key={item}>
                  <a href="#" className="hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
              Legal
            </h2>
            <ul className="text-body font-medium">
              {["Privacy Policy", "Licensing", "Terms & Conditions"].map((item) => (
                <li className="mb-4" key={item}>
                  <a href="#" className="hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download */}
          <div>
            <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
              Download
            </h2>
            <ul className="text-body font-medium">
              {["iOS", "Android", "Windows", "MacOS"].map((item) => (
                <li className="mb-4" key={item}>
                  <a href="#" className="hover:underline">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="px-4 py-6 bg-neutral-secondary-soft md:flex md:items-center md:justify-between">

          <span className="text-sm text-body sm:text-center">
            © 2026{" "}
            <a href="#" className="hover:underline">
              My Next App
            </a>
            . All Rights Reserved.
          </span>

          {/* Social Media */}
          <div className="flex mt-4 sm:justify-center md:mt-0 space-x-5">

            <a href="#" className="text-body hover:text-heading">
              <span className="sr-only">Facebook</span>
              Facebook
            </a>

            <a href="#" className="text-body hover:text-heading">
              <span className="sr-only">Discord</span>
              Discord
            </a>

            <a href="#" className="text-body hover:text-heading">
              <span className="sr-only">Twitter</span>
              Twitter
            </a>

            <a href="#" className="text-body hover:text-heading">
              <span className="sr-only">GitHub</span>
              GitHub
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}