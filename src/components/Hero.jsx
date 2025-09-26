// import React from "react";
// import { Link } from "react-router-dom";

// export default function Hero() {
//   return (
//     <section id="home" className="scroll-mt-24 bg-[#F6F5F3]">
//       <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
//           <div>
//             <h1 className="font-serif font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
//               Convert more with <br className="hidden sm:block" />
//               <span className="text-slate-900">software &amp; business</span>
//             </h1>

//             <p className="mt-6 text-lg sm:text-xl text-slate-700 max-w-2xl">
//               We’re the #1 technology partner for modern software and business platforms.
//               That means tools and solutions to help you win more new and repeat customers.
//             </p>

//             <div className="mt-8 flex flex-wrap gap-4">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center justify-center rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400 transition"
//               >
//                 Get in Touch
//               </Link>

//               <a
//                 href="#services"
//                 className="inline-flex items-center justify-center rounded-xl border border-slate-900/80 px-6 py-3 font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition"
//               >
//                 Our Services
//               </a>
//             </div>
//           </div>

//           <div className="relative">
//             <div className="absolute -z-10 inset-y-8 -right-8 -left-8 rounded-[28px] bg-white/70 hidden md:block" />
//             <div className="rounded-[28px] bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden">
//               <img src="/hero.jpg" alt="Product / dashboard preview" className="w-full h-auto object-cover" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[88vh] lg:min-h-[92vh] overflow-hidden"
    >
      {/* === Sentinel: navbar observes this to toggle transparent/solid === */}
      <div id="nav-sentinel" className="absolute top-0 left-0 w-px h-px" />

      {/* Background (image or video). Replace src as needed */}
      {/* IMAGE */}
      <img
        src="/assets/space-globe.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        fetchpriority="high"
      />
      {/* Or, VIDEO (swap the img above with this) */}
      {false && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/assets/hero-poster.jpg"
        >
          <source src="/assets/space-globe.mp4" type="video/mp4" />
        </video>
      )}

      {/* Overlay: vignette + darkening */}
      <div className="absolute inset-0 [background:radial-gradient(120%_120%_at_70%_10%,rgba(0,0,0,.15)_0%,rgba(0,0,0,.55)_60%,rgba(0,0,0,.75)_100%),linear-gradient(180deg,rgba(0,0,0,.10)_0%,rgba(0,0,0,.55)_55%,rgba(0,0,0,.75)_100%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 lg:px-16 pt-28 md:pt-32 pb-16 grid place-items-center text-center text-white">
        <div className="max-w-4xl">
          <p className="tracking-[0.28em] font-bold opacity-90 mb-2">IT SERVICES</p>
          <h1 className="font-serif font-extrabold leading-[1.08] text-4xl sm:text-5xl md:text-6xl">
            IT for the Anywhere Business
          </h1>

          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/85 px-7 py-3 font-semibold text-white hover:bg-white/10 transition"
            >
              Learn More
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#e14b34] px-7 py-3 font-semibold text-white hover:bg-[#cf3f29] transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

