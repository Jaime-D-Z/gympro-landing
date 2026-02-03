"use client";
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-xl border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
              </svg>
            </div>
            <span className="text-xl font-black text-white">
              GYM <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">PRO</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            <a 
              href="#planes" 
              className="px-5 py-2 text-gray-300 hover:text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
            >
              Planes
            </a>
            <a 
              href="#galeria" 
              className="px-5 py-2 text-gray-300 hover:text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
            >
              Galería
            </a>
            <a 
              href="#horarios" 
              className="px-5 py-2 text-gray-300 hover:text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
            >
              Horarios
            </a>
            <a 
              href="#contacto" 
              className="px-5 py-2 text-gray-300 hover:text-white font-medium rounded-xl hover:bg-white/5 transition-all duration-300"
            >
              Contacto
            </a>
            
            {/* CTA Button */}
            <a 
              href="#contacto" 
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(251,191,36,0.5)] transition-all duration-300 hover:scale-105"
            >
              Únete ahora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-white hover:bg-white/10 rounded-xl transition-colors duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress bar (opcional - muestra scroll) */}
      <div className="h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 transform origin-left scale-x-0 transition-transform duration-300" 
           style={{transform: 'scaleX(0)'}}
           id="progress-bar">
      </div>
    </nav>
  );
}