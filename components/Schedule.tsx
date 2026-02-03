"use client";
export default function Schedule() {
  const schedules = [
    { 
      days: "Lunes a Viernes", 
      time: "06:00 AM – 10:00 PM", 
      emoji: "🌅", 
      color: "from-blue-500 to-cyan-500",
      description: "Tu mejor momento para entrenar"
    },
    { 
      days: "Sábados y Domingos", 
      time: "08:00 AM – 06:00 PM", 
      emoji: "☀️", 
      color: "from-orange-500 to-red-500",
      description: "Fin de semana activo"
    },
  ];

  return (
    <section id="horarios" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-blue-500 text-sm font-semibold tracking-wider uppercase px-4 py-2 rounded-full bg-blue-50 border border-blue-200">
              Siempre disponible
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-gray-900">Abierto cuando</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
              tú lo necesitas
            </span>
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Horarios flexibles diseñados para tu estilo de vida
          </p>
        </div>

        {/* Schedule Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {schedules.map((schedule, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden"
            >
              {/* Card */}
              <div className={`relative p-10 rounded-3xl bg-gradient-to-br ${schedule.color} shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-500 hover:scale-105`}>
                {/* Efecto de brillo */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                <div className="relative text-white">
                  {/* Emoji animado */}
                  <div className="text-6xl mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {schedule.emoji}
                  </div>

                  {/* Días */}
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm font-bold uppercase tracking-wider opacity-90">
                      {schedule.days}
                    </p>
                  </div>

                  {/* Horario */}
                  <p className="text-4xl md:text-5xl font-black mb-4 leading-tight">
                    {schedule.time}
                  </p>

                  {/* Descripción */}
                  <p className="text-white/80 text-sm mb-6">
                    {schedule.description}
                  </p>

                  {/* Línea decorativa */}
                  <div className="h-1 w-20 bg-white/30 rounded-full group-hover:w-32 transition-all duration-500"></div>
                </div>

                {/* Patrón decorativo */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Info adicional */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Acceso 24/7 */}
            <div className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Acceso con tarjeta</h3>
              <p className="text-sm text-gray-600">Sistema de acceso electrónico seguro</p>
            </div>

            {/* Clases */}
            <div className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Clases grupales</h3>
              <p className="text-sm text-gray-600">Consulta horarios en recepción</p>
            </div>

            {/* Entrenadores */}
            <div className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Coaches certificados</h3>
              <p className="text-sm text-gray-600">Disponibles en horario de atención</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a 
            href="#contacto" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-2xl hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-105"
          >
            Reserva tu clase
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}