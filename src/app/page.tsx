'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const services = [
    {
      number: '01',
      title: 'Recursos',
      description: 'Las plantillas, prompts y skills que uso, abiertos',
      cta: 'gratis',
      href: '#recursos'
    },
    {
      number: '02',
      title: 'Webinar en vivo',
      description: 'Salís con tu primer sistema de IA corriendo',
      date: '12 de septiembre',
      href: '#webinar'
    },
    {
      number: '03',
      title: 'Sistemas y casos',
      description: 'Casos reales de salud, coworking y restaurante',
      href: '#casos'
    },
    {
      number: '04',
      title: 'Consultoría y MAINEXUS',
      description: '1:1, capacitaciones a equipos o el proyecto completo',
      href: '#consultoria'
    }
  ];

  const cases = [
    {
      industry: 'Salud',
      problem: 'Pacientes esperando 2 semanas por citas',
      solution: 'Sistema IA agenda automático',
      result: 'Citas en 24hs'
    },
    {
      industry: 'Coworking',
      problem: 'Gestión manual de espacios y facturación',
      solution: 'Automatización completa',
      result: '20 horas/semana ahorradas'
    },
    {
      industry: 'Restaurante',
      problem: 'Inventario desorganizado, desperdicios',
      solution: 'Sistema IA de control',
      result: '30% reducción de costos'
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-yellow-600">*</span> MAICELEDON
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#inicio" className="hover:text-yellow-600 transition">Inicio</a>
            <a href="#sobre" className="hover:text-yellow-600 transition">Sobre mí</a>
            <a href="#servicios" className="hover:text-yellow-600 transition">Servicios</a>
            <a href="#recursos" className="hover:text-yellow-600 transition">Recursos</a>
            <a href="#blog" className="hover:text-yellow-600 transition">Blog</a>
          </div>
          <a href="https://chat.whatsapp.com/GYGLmMQzpyIFd8QWg0sG5n" target="_blank" className="btn btn-primary">
            Agendar asesoría
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 flex items-center min-h-screen">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <p className="text-yellow-600 text-sm mb-4 font-semibold">IA • MARKETING • SISTEMAS • CRECIMIENTO</p>
            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              Tienes el talento.
              <br/>
              <span className="bg-gradient-to-r from-yellow-600 to-pink-500 bg-clip-text text-transparent">
                Ahora necesitas un sistema
              </span>
              <br/>
              que te traiga clientes.
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-lg">
              Te ayudo a usar inteligencia artificial, marketing y automatización para construir una presencia digital que atraiga oportunidades, convierta clientes y te permita crecer con claridad.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="btn btn-primary">Quiero construir mi sistema</button>
              <button className="btn btn-secondary">Descargar recurso gratis</button>
            </div>
            <p className="text-sm text-gray-500 mt-6">
              <span className="text-yellow-600">enfócate • conecta • crea • impacta • escala</span>
            </p>
          </div>
          
          <div className="relative h-96 md:h-full hidden md:block">
            <div className="bg-gradient-to-br from-yellow-600/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur">
              <p className="text-center text-gray-400">[Tu foto profesional aquí]</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-20 border-t border-white/10">
        <h2 className="text-4xl font-bold mb-16 text-center">¿Qué hay acá?</h2>
        <div className="space-y-8">
          {services.map((service, idx) => (
            <div key={idx} className="border-b border-white/10 pb-8 hover:border-yellow-600/50 transition">
              <div className="flex items-start gap-6">
                <span className="text-5xl font-bold text-yellow-600 min-w-fit">{service.number}</span>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  {service.date && <p className="text-yellow-600 text-sm font-semibold">{service.date}</p>}
                  {service.cta && <p className="text-yellow-600 text-sm font-semibold">{service.cta}</p>}
                </div>
                <span className="text-2xl hover:text-yellow-600 transition cursor-pointer">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CASOS */}
      <section id="casos" className="py-20 border-t border-white/10">
        <h2 className="text-4xl font-bold mb-16">Sistemas y casos reales</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((caseItem, idx) => (
            <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-8 hover:border-yellow-600/50 transition">
              <div className="text-3xl mb-4">🏥</div>
              <h3 className="text-xl font-bold mb-4">{caseItem.industry}</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-500">Problema</p>
                  <p className="text-white">{caseItem.problem}</p>
                </div>
                <div>
                  <p className="text-gray-500">Solución</p>
                  <p className="text-white">{caseItem.solution}</p>
                </div>
                <div>
                  <p className="text-gray-500">Resultado</p>
                  <p className="text-yellow-600 font-semibold">{caseItem.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AUDITORÍA GRATIS */}
      <section className="py-20 border-t border-white/10 bg-white/5 rounded-xl mx-6 px-12">
        <h2 className="text-4xl font-bold mb-6 text-center">Auditoría IA a tu web GRATIS</h2>
        <p className="text-xl text-center text-gray-400 mb-8 max-w-2xl mx-auto">
          Descubre qué está faltando en tu página web. 3 puntos clave para mejorar y empezar a atraer clientes.
        </p>
        <div className="text-center">
          <button className="btn btn-primary">Auditar mi web ahora</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-500">
        <p>© 2025 MAICELEDON. Todos los derechos reservados.</p>
        <a href={`https://wa.me/12399615069`} target="_blank" className="text-yellow-600 hover:text-yellow-500 mt-4 block">
          Unirme a la comunidad
        </a>
      </footer>
    </div>
  );
}
