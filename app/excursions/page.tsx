import Image from "next/image"
import Link from "next/link"
import { 
  ArrowRight, MapPin, Clock, Star, Mountain, Waves, Compass, 
  Shield, Users, Award, Heart, CheckCircle, Phone, Mail, 
  Calendar, ChevronDown, Sparkles, Camera, Sun, Tent, Film,
  Zap, Globe, Clock3, TrendingUp
} from "lucide-react"

export default function ExcursionsPage() {
  return (
    <main className="bg-white overflow-x-hidden">

      {/* ================= HERO CINEMATIC ================= */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src="/excursion/hero exu.webp"
          alt="Excursiones en Marruecos"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <div className="max-w-6xl text-center">
          
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-[0.9]">
              <span className="block">DESCUBRE</span>
              <span className="block bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                MARRUECOS
              </span>
            </h1>

            <p className="mt-8 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-light">
              Cascadas, desiertos, montañas y pueblos bereberes. 
              <br />
              <span className="text-orange-400 font-semibold">Vive experiencias inolvidables</span> con nuestros guías locales expertos.
            </p>

            <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
              <a
                href="#excursiones"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-10 py-5 text-lg font-bold tracking-wide text-white shadow-2xl shadow-orange-500/50 transition-all duration-500 hover:shadow-orange-500/80 hover:-translate-y-2 hover:scale-105"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10">Explorar Excursiones</span>
                <ArrowRight className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </a>

              <Link
                href="/contacto"
                className="group flex items-center justify-center gap-3 rounded-full border-2 border-white/50 bg-white/10 backdrop-blur-xl px-10 py-5 text-lg font-bold text-white transition-all duration-500 hover:border-white hover:bg-white/20 hover:-translate-y-2"
              >
                Contactar
                <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING STATS ================= */}
      <section className="relative z-2 -mt-2 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-3xl bg-white/90 backdrop-blur-xl p-10 shadow-2xl shadow-gray-900/20 border border-white/50">
            {[
              { value: "12+", label: "Destinos Únicos", icon: Compass, color: "from-orange-500 to-amber-500" },
              { value: "5000+", label: "Viajeros Felices", icon: Users, color: "from-blue-500 to-cyan-500" },
              { value: "4.9★", label: "Valoración Media", icon: Star, color: "from-amber-500 to-yellow-500" },
              { value: "24/7", label: "Soporte Premium", icon: Phone, color: "from-green-500 to-emerald-500" },
            ].map((stat, i) => (
              <div key={i} className="text-center group cursor-pointer">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-black text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INFO CARDS ================= */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: Shield, title: "Cancelación Gratis", desc: "Cancela hasta 24h antes sin coste. Tu dinero está 100% protegido.", color: "from-blue-500 to-cyan-500", bg: "bg-blue-50" },
              { icon: Zap, title: "Confirmación Instantánea", desc: "Recibe tu confirmación inmediatamente después de reservar.", color: "from-green-500 to-emerald-500", bg: "bg-green-50" },
              { icon: Heart, title: "Atención 24/7", desc: "Estamos disponibles todos los días para ayudarte en tu viaje.", color: "from-purple-500 to-pink-500", bg: "bg-purple-50" },
            ].map((item, i) => (
              <div key={i} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                <div className={`relative ${item.bg} rounded-3xl p-8 border border-white/50 backdrop-blur-xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}>
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXCURSIONES DE UN DÍA - MARRAKECH ================= */}
      <section id="excursiones" className="scroll-mt-24 py-32 bg-gradient-to-b from-white via-orange-50/20 to-white">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-orange-500/30">
              <MapPin className="h-5 w-5" />
              Excursiones de un día
            </span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              Descubre <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Marrakech</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              Las mejores excursiones de un día para explorar la naturaleza, la historia y la cultura desde Marrakech.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* OURIKA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/OURIKA/ourika.webp" alt="Valle de Ourika" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-orange-500" /> Naturaleza
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 60 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">Valle de Ourika</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Descubre pueblos bereberes, el río Ourika, montañas del Atlas y hermosas cascadas.</p>
                  <ul className="mt-6 space-y-3">
                    {["Cascadas de Setti Fatma", "Pueblos bereberes auténticos", "Almuerzo tradicional incluido"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-orange-600">35€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">8-9 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/ourika" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* OUZOUD */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   Más Popular
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/ouzoud/ouzoud.webp" alt="Cascadas de Ouzoud" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-blue-500" /> Cascadas
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 150 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">Cascadas de Ouzoud</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Visita las cascadas más famosas de Marruecos, pasea entre olivares y descubre los monos salvajes.</p>
                  <ul className="mt-6 space-y-3">
                    {["Cascadas de 110 metros", "Monos de Berbería salvajes", "Paseo en barca opcional"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-orange-600">40€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">10-11 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/ouzoud" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* AGAFAY */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/agafay/agafay.webp" alt="Desierto de Agafay" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Tent className="h-4 w-4 text-amber-600" /> Desierto
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Tarde / Noche</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 30 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-orange-600 transition-colors">Desierto de Agafay</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Vive la experiencia del desierto cerca de Marrakech con paseos en camello y cena bajo las estrellas.</p>
                  <ul className="mt-6 space-y-3">
                    {["Paseo en camello al atardecer", "Cena bereber tradicional", "Espectáculo de música en vivo"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-orange-600">50€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">5-6 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/agafay" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ESSAOUIRA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/essaouira/essaouira1.webp" alt="Essaouira" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Waves className="h-4 w-4 text-blue-500" /> Costa
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 180 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">Essaouira</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">La Perla del Atlántico. Murallas portuguesas, puerto pesquero y medina azul Patrimonio UNESCO.</p>
                  <ul className="mt-6 space-y-3">
                    {["Puerto pesquero y barcas azules", "Murallas de la Skala", "Almuerzo de pescado fresco"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-blue-600">40€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">10-11 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/essaouira" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* AIT BEN HADDOU */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-amber-600 to-orange-600 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   Patrimonio UNESCO
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/aitbenhadou/aitbenhaddou4.webp" alt="Ait Ben Haddou" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Film className="h-4 w-4 text-amber-600" /> Cine
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 200 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">Ait Ben Haddou</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">El ksar fortificado más famoso de Marruecos. Escenario de Gladiator, Game of Thrones y más.</p>
                  <ul className="mt-6 space-y-3">
                    {["Ksar Patrimonio UNESCO", "Escenario de Hollywood", "Paso de Tizi n'Tichka"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-amber-600">45€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">10-11 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/ait-ben-haddou" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-600/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* IMLIL */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/imlil/imlil.webp" alt="Imlil" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Mountain className="h-4 w-4 text-green-600" /> Montaña
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 65 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">Imlil y Toubkal</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Base para escalar el Toubkal (4.167m). Pueblos de montaña, paisajes espectaculares y cultura bereber.</p>
                  <ul className="mt-6 space-y-3">
                    {["Valle del Alto Atlas", "Cultura bereber auténtica", "Trekking y naturaleza"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-green-600">50€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">8-9 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/imlil" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= AVENTURAS DE VARIOS DÍAS ================= */}
      <section className="py-32 bg-gradient-to-b from-amber-50/30 via-white to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-amber-500/30">
              <Tent className="h-5 w-5" />
              Aventuras de varios días
            </span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              Sahara y <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Sur</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              Excursiones de 2 a 3 días para vivir la experiencia completa del desierto y las kasbahs del sur.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* MERZOUGA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-amber-500 to-orange-600 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                   Aventura Sahara
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/merzouga/merzouga.webp" alt="Merzouga" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Tent className="h-4 w-4 text-orange-600" /> Sahara
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> 3 Días / 2 Noches</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 560 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">Merzouga - Erg Chebbi</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Las dunas más altas de Marruecos. Noche en campamento de lujo, paseo en camello y amanecer mágico.</p>
                  <ul className="mt-6 space-y-3">
                    {["Dunas de Erg Chebbi (150m)", "Noche en campamento bereber", "Paseo en camello al atardecer"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-amber-600">150€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">3 Días</div>
                      </div>
                    </div>
                    <Link href="/excursions/merzouga" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ZAGORA */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/zagora/zagora.webp" alt="Zagora" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Sun className="h-4 w-4 text-amber-600" /> Desierto
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> 2 Días / 1 Noche</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 360 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-amber-600 transition-colors">Zagora y Dunas Tinfou</h3>
                 <p className="mt-4 text-gray-600 leading-relaxed">Famosa por su letrero &quot;Tombuctú 52 días&quot;. Palmerales infinitos y experiencia sahariana auténtica.</p>
                  <ul className="mt-6 space-y-3">
                    {["Dunas de Tinfou", "Palmerales y kasbahs", "Noche en jaima tradicional"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-amber-600">120€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">2 Días</div>
                      </div>
                    </div>
                    <Link href="/excursions/zagora" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* OUARZAZATE */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/Ouarzazate/ouarzazate8.webp" alt="Ouarzazate" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Film className="h-4 w-4 text-red-600" /> Cine
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.9
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día / 2 Días</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 200 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-red-600 transition-colors">Ouarzazate</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">La puerta del desierto. Estudios de cine famosos, kasbahs impresionantes y ruta de las mil kasbahs.</p>
                  <ul className="mt-6 space-y-3">
                    {["Kasbah Taourirt", "Estudios Atlas de Cine", "Ruta de las Kasbahs"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-red-600">60€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">1-2 Días</div>
                      </div>
                    </div>
                    <Link href="/excursions/ouarzazate" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-500 to-orange-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= EXCURSIONES DESDE FEZ ================= */}
      <section className="py-32 bg-gradient-to-b from-white to-orange-50/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20 text-center">
            <span className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-500/30">
              <MapPin className="h-5 w-5" />
              Desde Fez
            </span>
            <h2 className="mt-8 text-5xl md:text-7xl font-black text-gray-900 tracking-tighter">
              Descubre <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Fez</span> y el Norte
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600 leading-relaxed">
              Ciudades imperiales, montañas y la famosa ciudad azul con nuestras excursiones guiadas desde Fez.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

            {/* AZROU */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/azrou/azrou.webp" alt="Azrou" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <Mountain className="h-4 w-4 text-green-600" /> Bosques
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 90 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors">Azrou</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Descubre el bosque de cedros, observa los monos de Berbería y disfruta de la naturaleza del Medio Atlas.</p>
                  <ul className="mt-6 space-y-3">
                    {["Bosque de cedros milenarios", "Monos de Berbería en libertad", "Pueblos bereberes de montaña"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-green-600">45€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">8-9 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/azrou" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* MEKNES */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/meknes/meknes.webp" alt="Meknes" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <MapPin className="h-4 w-4 text-purple-600" /> Imperial
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 4.8
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 60 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-purple-600 transition-colors">Meknes y Volubilis</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Explora la ciudad imperial de Meknes y las impresionantes ruinas romanas de Volubilis (UNESCO).</p>
                  <ul className="mt-6 space-y-3">
                    {["Puerta Bab Mansour", "Ruinas romanas de Volubilis", "Palacio Dar El Makhzen"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-purple-600">50€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">8 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/meknes" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* CHEFCHAOUEN */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
                <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-r from-blue-500 to-cyan-500 py-3 text-center text-xs font-black uppercase tracking-wider text-white shadow-lg">
                  📸 Más Fotogénica
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/excursion/chefchaouen/chefchaouen0.webp" alt="Chefchaouen" fill className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm px-4 py-2 text-xs font-bold text-gray-900 shadow-lg">
                    <MapPin className="h-4 w-4 text-blue-500" /> Ciudad Azul
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-xs font-bold text-white shadow-lg">
                    <Star className="h-4 w-4 fill-white" /> 5.0
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4" /> Día completo</span>
                    <span className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4" /> 200 km</span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">Chefchaouen</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">Pasea por la famosa ciudad azul y disfruta de sus calles pintorescas, mercados y vistas al Rif.</p>
                  <ul className="mt-6 space-y-3">
                    {["Calles azules icónicas", "Plaza Uta el-Hammam", "Vistas panorámicas del Rif"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Desde</span>
                        <div className="text-3xl font-black text-blue-600">55€</div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">Duración</span>
                        <div className="text-lg font-bold text-gray-900">10-11 horas</div>
                      </div>
                    </div>
                    <Link href="/excursions/chefchaouen" className="w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      Ver Detalles <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="relative py-32 overflow-hidden">
        <Image src="/excursion/agafay/agafay.webp" alt="Marruecos" fill className="object-cover scale-110" />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/95 via-orange-500/90 to-amber-600/95" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">Listo para la aventura ?</h2>
          <p className="mt-8 text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Reserva tu excursión hoy y vive una experiencia inolvidable en Marruecos con nuestros guías locales.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
            <Link href="/contacto" className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-12 py-6 text-xl font-black text-orange-600 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-white/50 hover:scale-105">
              <Calendar className="h-6 w-6" /> Reservar Ahora <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
            </Link>
            <a href="tel:+212600000000" className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-white bg-white/10 backdrop-blur-xl px-12 py-6 text-xl font-black text-white transition-all duration-500 hover:bg-white/20 hover:-translate-y-2">
              <Phone className="h-6 w-6" /> +212 682 986 510
            </a>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row justify-center gap-8 text-white/90">
            <div className="flex items-center justify-center gap-3"><Mail className="h-6 w-6" /><span className="text-lg">info@rutasinfiltros.com</span></div>
            <div className="flex items-center justify-center gap-3"><MapPin className="h-6 w-6" /><span className="text-lg">Merzouga, Errachidia, Marruecos</span></div>
          </div>
        </div>
      </section>

    </main>
  )
}