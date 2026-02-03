"use client";
const plans = [
  { 
    name: "Mensual", 
    price: "S/80", 
    featured: false, 
    emoji: "📅", 
    period: "Prueba",
    description: "Perfecto para empezar",
    features: [
      "Acceso total a máquinas",
      "Evaluación nutricional",
      "Zona de cardio",
      "App de seguimiento"
    ]
  },
  { 
    name: "Trimestral", 
    price: "S/200", 
    featured: true, 
    emoji: "⚡", 
    period: "Recomendado",
    description: "La mejor relación precio-valor",
    features: [
      "Acceso total a máquinas",
      "Evaluación nutricional",
      "Zona de cardio",
      "Clases grupales ilimitadas",
      "Entrenador personal (2 sesiones)",
      "App de seguimiento premium"
    ]
  },
  { 
    name: "Anual", 
    price: "S/700", 
    featured: false, 
    emoji: "🏆", 
    period: "Máximo ahorro",
    description: "Compromiso total",
    features: [
      "Acceso total a máquinas",
      "Evaluación nutricional mensual",
      "Zona de cardio VIP",
      "Clases grupales ilimitadas",
      "Entrenador personal (10 sesiones)",
      "App premium + wearables"
    ]
  },
];

export default function Plans() {
  return (
    <section id="planes" className="relative py-24 bg-black overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Grid de fondo */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-yellow-400 text-sm font-semibold tracking-wider uppercase px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20">
              Elige tu plan
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-white">
            Planes que se adaptan
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
              a tus objetivos
            </span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Elige el plan perfecto para tu transformación. Sin compromisos ocultos.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`relative group ${
                plan.featured 
                ? "md:-mt-6 md:mb-6" 
                : ""
              }`}
            >
              {/* Badge "Mejor opción" */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-sm font-black rounded-full shadow-lg">
                    ⭐ MEJOR OPCIÓN
                  </div>
                </div>
              )}

              {/* Card */}
              <div 
                className={`relative h-full p-8 rounded-3xl backdrop-blur-sm transition-all duration-500 ${
                  plan.featured 
                  ? "bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-2 border-yellow-500/30 shadow-[0_0_50px_rgba(234,179,8,0.2)] hover:shadow-[0_0_70px_rgba(234,179,8,0.3)] scale-105" 
                  : "bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10"
                } hover:scale-105`}
              >
                {/* Efecto de brillo */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

                <div className="relative">
                  {/* Emoji */}
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {plan.emoji}
                  </div>

                  {/* Nombre del plan */}
                  <h3 className={`text-2xl font-black uppercase mb-2 ${
                    plan.featured ? "text-yellow-400" : "text-white"
                  }`}>
                    {plan.name}
                  </h3>

                  {/* Period */}
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                    {plan.period}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-gray-500 mb-6">
                    {plan.description}
                  </p>

                  {/* Precio */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className={`text-5xl md:text-6xl font-black ${
                        plan.featured 
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500" 
                        : "text-white"
                      }`}>
                        {plan.price}
                      </span>
                      <span className="text-gray-500 text-sm">/periodo</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <svg className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          plan.featured ? "text-yellow-400" : "text-emerald-400"
                        }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button 
                    className={`w-full py-4 rounded-xl font-black uppercase transition-all duration-300 ${
                      plan.featured 
                      ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:scale-105" 
                      : "bg-white/5 border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/30"
                    }`}
                  >
                    {plan.featured ? "Comenzar ahora" : "Elegir plan"}
                    <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nota adicional */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm mb-4">
            ✨ Todos los planes incluyen acceso 24/7 y sin permanencia
          </p>
          <a href="#contacto" className="text-yellow-400 hover:text-yellow-300 font-semibold text-sm transition-colors">
            ¿Necesitas un plan personalizado? Contáctanos →
          </a>
        </div>
      </div>
    </section>
  );
}