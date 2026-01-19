import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-32 overflow-hidden border-b-8 border-blue-900">
        {/* Abstract metallic texture overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#0f172a_25%,#1e293b_25%,#1e293b_50%,#0f172a_50%,#0f172a_75%,#1e293b_75%,#1e293b_100%)] bg-[length:20px_20px] opacity-10"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-2 bg-blue-900 border border-blue-700 text-blue-100 text-sm font-bold uppercase tracking-widest">
            ISO 9001:2015 Certified Manufacturing
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight text-white uppercase" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Precision<br />
            <span className="text-blue-500">Engineering</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed font-medium border-l-4 border-blue-600 pl-6 text-left md:text-center md:border-l-0 md:pl-0">
            Delivering high-performance industrial machine parts and custom fabrication solutions.
            Built for reliability. Engineered for the future.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/products"
              className="px-8 py-4 bg-blue-700 text-white font-bold uppercase tracking-wide hover:bg-blue-600 transition-colors border-2 border-transparent hover:border-white"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-transparent border-2 border-slate-400 text-slate-300 font-bold uppercase tracking-wide hover:bg-white hover:text-slate-900 hover:border-white transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-800 border-b border-slate-700 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-600">
            <div>
              <div className="text-4xl font-extrabold text-white mb-1">25+</div>
              <div className="text-slate-400 font-bold uppercase text-sm tracking-wider">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white mb-1">500+</div>
              <div className="text-slate-400 font-bold uppercase text-sm tracking-wider">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white mb-1">100%</div>
              <div className="text-slate-400 font-bold uppercase text-sm tracking-wider">Quality Guarantee</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white mb-1">24/7</div>
              <div className="text-slate-400 font-bold uppercase text-sm tracking-wider">Support Team</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 uppercase tracking-tight">Why Choose IndusParts?</h2>
            <div className="w-24 h-1 bg-blue-800 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">
              We combine traditional craftsmanship with modern technology to deliver superior industrial solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 bg-white border-b-4 border-slate-300 hover:border-blue-800 transition-all duration-300 shadow-sm">
              <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-none flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <span className="text-3xl">⚙️</span>
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-slate-900 uppercase">Advanced Technology</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Equipped with the latest CNC machining centers and hydraulic systems for precise component manufacturing.
              </p>
            </div>

            <div className="group p-8 bg-white border-b-4 border-slate-300 hover:border-blue-800 transition-all duration-300 shadow-sm">
              <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-none flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-slate-900 uppercase">Quality Assurance</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                ISO certified processes with rigorous multi-stage testing to ensure zero-defect delivery.
              </p>
            </div>

            <div className="group p-8 bg-white border-b-4 border-slate-300 hover:border-blue-800 transition-all duration-300 shadow-sm">
              <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-none flex items-center justify-center mb-6 group-hover:bg-blue-800 group-hover:text-white transition-colors">
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-slate-900 uppercase">Timely Delivery</h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                Robust logistics network tailored for industrial clients ensuring on-time delivery globally.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

}
