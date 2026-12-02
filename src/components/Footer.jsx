
export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-gray-400 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* 6 COLUMN GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8 text-xs">

          {/* 1️⃣ LOGO */}
          <div className="space-y-4">
            <p>
              Empowering developers through{" "}
              <span className="text-cyan-400 font-medium">
                YOUTHSMANIA 1.O
              </span>
            </p>
          </div>

          {/* 2️⃣ MAP */}
          <div className="space-y-2">
            <div className="relative h-40 rounded-md overflow-hidden border border-white/10">
              <iframe
                title="location"
                src="https://www.google.com/maps?q=15.1004188,75.4555657&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />

              <a
                href="https://maps.app.goo.gl/PkTCfuBSAiz4AQnh9"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0"
              ></a>
            </div>

            <a
              href="https://maps.app.goo.gl/PkTCfuBSAiz4AQnh9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline text-xs"
            >
              View on Google Maps
            </a>
          </div>

          {/* 3️⃣ CONTACT */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Contact</h4>

            <a
              href="mailto:codefiesta6@agadiengcollege.com"
              className="block hover:text-cyan-400 transition"
            >
            
            </a>

            <p>
              📍 Lakshmeshwar, SH 6, Gadag,
              <br />
              Karnataka – 582116
            </p>
          </div>

          {/* 4️⃣ STUDENT COORDINATORS */}
          <div>
            <h4 className="text-sky-400 font-semibold mb-3">
              Student Coordinators
            </h4>

            <ul className="space-y-2">
              <li className="flex justify-between whitespace-nowrap">
                <span>Rakshita Halagatti</span>
                <a href="tel:+919742876149" className="text-gray-500 hover:text-cyan-400">
                  +91 97428 76149
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Bhoomika K</span>
                <a href="tel:+918618777511" className="text-gray-500 hover:text-cyan-400">
                  +91 86187 7511
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Kavya M Angadi</span>
                <a href="tel:+919535948252" className="text-gray-500 hover:text-cyan-400">
                  +91 95359 48252
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Raghavendrasing H</span>
                <a href="tel:+919482672566" className="text-gray-500 hover:text-cyan-400">
                  +91 94826 72566
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Sanket Ganji</span>
                <a href="tel:+918217852412" className="text-gray-500 hover:text-cyan-400">
                  +91 82178 52412
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Shankar Kammar</span>
                <a href="tel:+919035528726" className="text-gray-500 hover:text-cyan-400">
                  +91 91081 05491
                </a>
              </li>
            </ul>
          </div>

          {/* 5️⃣ FACULTY COORDINATORS */}
          <div>
            <h4 className="text-green-400 font-semibold mb-3">
              Faculty Coordinators
            </h4>

            <ul className="space-y-2">
              <li className="flex justify-between whitespace-nowrap">
                <span>Prof. Shrikanth M</span>
                <a href="tel:+919035528726" className="text-gray-500 hover:text-cyan-400">
                  +91 90355 28726
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Prof. Sunita H</span>
                <a href="tel:+919902772151" className="text-gray-500 hover:text-cyan-400">
                  +91 99027 72151
                </a>
              </li>

              <li className="flex justify-between whitespace-nowrap">
                <span>Mrs. Pallavi H</span>
                <a href="tel:+916361885831" className="text-gray-500 hover:text-cyan-400">
                  +91 63618 85831
                </a>
              </li>
            </ul>
          </div>

        </div> {/* FIX: Closing GRID div */}

        {/* BOTTOM */}
        <div className="mt-16 text-center border-t border-white/10 pt-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-widest text-white/20">
            YOUTHSMANIA 1.O
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            © 2026 Team YOUTHSMANIA. All Rights Reserved.
          </p>

          <p className="text-sm text-gray-500">
            Made with ❤️ by Ganesh M B
          </p>
        </div>

      </div>
    </footer>
  );
}
