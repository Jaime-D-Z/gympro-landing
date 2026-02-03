"use client";
export default function Gallery() {
  const gallery = [
    { img: "/gym.jpg", alt: "Zona de pesas", title: "Zona de Pesas", description: "Equipamiento de última generación", emoji: "💪" },
    { img: "/gym1.jpg", alt: "Zona de cardio", title: "Zona de Cardio", description: "Tecnología cardiovascular avanzada", emoji: "🏃" },
  ];

  return (
    <section id="galeria" className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-200/30 to-red-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-200/30 to-pink-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-orange-500 text-sm font-semibold tracking-wider uppercase px-4 py-2 rounded-full bg-orange-50 border border-orange-200">
              Nuestras Instalaciones
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-gray-900">Tu</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500">
              Templo del Fitness
            </span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Infraestructura de clase mundial diseñada para tu transformación
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {gallery.map((item, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-500"
            >
              {/* Imagen */}
              <div className="relative h-96 overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>
                
                {/* Contenido */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {/* Emoji animado */}
                  <div className="text-6xl mb-4 transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    {item.emoji}
                  </div>
                  
                  {/* Título */}
                  <h3 className="text-3xl md:text-4xl font-black text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Descripción */}
                  <p className="text-gray-300 text-sm md:text-base opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                    {item.description}
                  </p>
                  
                  {/* Línea decorativa */}
                  <div className="mt-4 h-1 w-0 group-hover:w-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-500 delay-200"></div>
                </div>

                {/* Badge superior */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                  <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-sm font-semibold">
                    Explorar
                    <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-16">
          <a 
            href="#contacto" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-2xl hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all duration-300 hover:scale-105"
          >
            Agenda tu visita
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}