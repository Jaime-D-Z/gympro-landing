"use client";
export default function Hero() {
  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Video o imagen de fondo (placeholder) */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('/gym-pattern.jpg')] bg-cover bg-center opacity-20"></div>
      </div>

      {/* Elementos decorativos animados */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-orange-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse delay-700"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-red-500/20 rounded-full mix-blend-screen blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Grid de fondo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Contenido principal */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto pt-20">
        {/* Badge superior */}
        <div className="inline-block mb-8 animate-fade-in">
          <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 backdrop-blur-sm border border-yellow-500/20 rounded-full">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
            </span>
            <span className="text-yellow-400 text-sm font-semibold">Nuevo: Clases de CrossFit</span>
          </div>
        </div>

        {/* Título principal */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-8 leading-none">
          <span className="block text-white animate-slide-up">Supera</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 animate-slide-up delay-100">
            tus límites
          </span>
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-2xl mb-12 font-light max-w-3xl mx-auto leading-relaxed text-gray-300 animate-fade-in delay-200">
          El entrenamiento más <span className="text-yellow-400 font-bold">intenso de Lima</span>. 
          <br className="hidden md:block" />
          Tecnología de punta y coaches certificados a tu servicio.
        </p>

        {/* Botones CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in delay-300">
          <a
            href="#contacto"
            className="group relative px-10 py-5 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl font-black uppercase text-black overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(251,191,36,0.6)] hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Inscríbete ahora
            </span>
          </a>
          
          <a
            href="#planes"
            className="group px-10 py-5 bg-white/5 backdrop-blur-sm border-2 border-white/20 rounded-2xl font-black uppercase text-white transition-all duration-300 hover:bg-white/10 hover:border-yellow-400/50 hover:scale-105"
          >
            <span className="flex items-center gap-2">
              Ver planes
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-8 border-t border-white/10 animate-fade-in delay-400">
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
              500+
            </div>
            <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Miembros activos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 mb-2">
              15+
            </div>
            <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Años de experiencia</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 mb-2">
              24/7
            </div>
            <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">Siempre abierto</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-700 {
          animation-delay: 0.7s;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}