import React, { useState } from 'react';
import { 
  Zap, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Server, 
  Clock, 
  CheckCircle, 
  BarChart3, 
  ArrowRight,
  RefreshCw,
  XCircle,
  Menu,
  X
} from 'lucide-react';

const OneFreshFeedLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* NAVIGATION */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <RefreshCw className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">OneFreshFeed</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problema" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">El Problema</a>
              <a href="#solucion" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Cómo Funciona</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Pricing</a>
              <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
                Solicitar Auditoría
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 py-4 px-4 space-y-4">
            <a href="#problema" className="block text-slate-600 font-medium" onClick={() => setIsMenuOpen(false)}>El Problema</a>
            <a href="#solucion" className="block text-slate-600 font-medium" onClick={() => setIsMenuOpen(false)}>Cómo Funciona</a>
            <a href="#pricing" className="block text-slate-600 font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-lg text-sm font-semibold">
              Solicitar Auditoría
            </button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Live Sync Activo
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
          Elimina el desfase de stock en <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Google Shopping</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Actualizaciones cada 60 segundos. Reduce clics desperdiciados, estabiliza tus campañas PMax y evita suspensiones en Merchant Center.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-lg font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 hover:-translate-y-1">
            Solicitar Auditoría Gratuita
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-lg font-bold text-lg hover:bg-slate-50 transition-all hover:border-slate-300 flex items-center justify-center gap-2">
            <Zap className="w-5 h-5 text-emerald-500" /> Ver demo técnica
          </button>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-500 font-medium">
          <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> Sin impacto en rendimiento web</span>
          <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> Compatible con cualquier plataforma</span>
          <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-emerald-500" /> Setup en &lt; 24h</span>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section id="problema" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Estás perdiendo dinero mientras lees esto</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">El problema no es que no tengas un feed. El problema es la latencia de datos y la falta de control sobre lo que envías a Google.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <TrendingUp className="w-6 h-6 text-red-500" />,
                title: "Clics Desperdiciados",
                desc: "Pagas tráfico hacia productos que se agotaron hace horas."
              },
              {
                icon: <AlertTriangle className="w-6 h-6 text-amber-500" />,
                title: "Errores de Feed",
                desc: "Availability mismatch y price mismatch constantes en Merchant Center."
              },
              {
                icon: <BarChart3 className="w-6 h-6 text-slate-500" />,
                title: "PMax Inestable",
                desc: "El algoritmo no aprende correctamente con señales sucias de stock."
              },
              {
                icon: <XCircle className="w-6 h-6 text-indigo-500" />,
                title: "Equipo Saturado",
                desc: "Tu equipo pierde horas apagando fuegos en lugar de optimizar."
              }
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-4 border border-slate-100">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET AUDIENCE - TABS */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Diseñado para cada stakeholder</h2>
            <p className="text-slate-400 max-w-2xl text-lg">Resolvemos el caos operativo desde tres perspectivas críticas.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Card 1: Performance */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Paid Media Lead</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">ROAS & Eficiencia</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Cansado del ROAS inestable y desperdicio por OOS.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Updates cada 60s para señales limpias al algoritmo.</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-700">
                <p className="text-sm font-medium text-emerald-400">Resultado: Campañas estables.</p>
              </div>
            </div>

            {/* Card 2: Ecom Director */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-600 text-xs font-bold px-3 py-1 rounded-bl-lg">
                IMPACTO P&L
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Ecommerce Director</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Ventas & Ops</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Pérdida de ventas y cancelaciones por stock fantasma.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Reducción drástica de cancelaciones y coste operativo.</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-700">
                <p className="text-sm font-medium text-emerald-400">Resultado: Más ventas netas.</p>
              </div>
            </div>

            {/* Card 3: CTO */}
            <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-8 hover:bg-slate-800 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <Server className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">CTO / Tech Lead</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-wide">Estabilidad & Seguridad</p>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Miedo a XMLs pesados que tiran el servidor.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">Arquitectura incremental, logs, y uso mínimo de recursos.</span>
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-700">
                <p className="text-sm font-medium text-emerald-400">Resultado: 0 carga técnica extra.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="solucion" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">No es un XML más. Es sincronización continua.</h2>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>

          <div className="grid lg:grid-cols-4 gap-8">
            {[
              { title: "Detección", text: "Detectamos cambios de precio o stock al instante en tu backend.", icon: "🔍" },
              { title: "Procesado Incremental", text: "Solo procesamos el diferencial. No regeneramos todo el feed.", icon: "⚙️" },
              { title: "Push (60s)", text: "Enviamos la actualización a Merchant Center vía API.", icon: "🚀" },
              { title: "Auditoría", text: "Monitorización de éxito y alertas automáticas si falla.", icon: "🛡️" }
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm relative text-center lg:text-left">
                 <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-xl mb-4 mx-auto lg:mx-0">
                   {step.icon}
                 </div>
                 <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                 <p className="text-slate-600 text-sm">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS CASE STUDY */}
      <section className="py-20 bg-emerald-50 border-y border-emerald-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-emerald-900/5 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold mb-6">CASO REAL (ANONIMIZADO)</div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">De desperdiciar presupuesto a dominar la categoría.</h3>
              <p className="text-slate-600 mb-6">
                Un retailer de moda con 15.000 SKUs sufría de discrepancias de "availability" que bloqueaban su cuenta de Merchant Center cada Black Friday.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  Solución: Sync Incremental cada 60s
                </li>
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  Alertas en tiempo real vía Slack
                </li>
              </ul>
            </div>
            
            <div className="md:w-1/2 w-full">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                  <div className="text-4xl font-extrabold text-emerald-600 mb-1">-92%</div>
                  <div className="text-sm text-slate-500 font-medium">Errores en GMC</div>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                  <div className="text-4xl font-extrabold text-emerald-600 mb-1">+18%</div>
                  <div className="text-sm text-slate-500 font-medium">Productos Aprobados</div>
                </div>
                <div className="bg-slate-900 col-span-2 p-6 rounded-2xl text-center text-white">
                  <div className="text-4xl font-extrabold text-emerald-400 mb-1">-15%</div>
                  <div className="text-sm text-slate-400 font-medium">Desperdicio de Ad Spend (Productos OOS)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Precios transparentes. ROI inmediato.</h2>
          <p className="text-slate-600">Pagas según complejidad y valor, no por visitas a tu web.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Starter */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Starter</h3>
            <p className="text-sm text-slate-500 mb-6">Para catálogos pequeños y medios.</p>
            <div className="text-3xl font-extrabold text-slate-900 mb-8">99€</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> 1 País</li>
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> Frecuencia Estándar</li>
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> Soporte Email</li>
            </ul>
            <button className="w-full py-3 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50">Solicitar Demo</button>
          </div>

          {/* Pro */}
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 relative shadow-2xl transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wide">
              RECOMENDADO
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
            <p className="text-sm text-slate-400 mb-6">Donde el ROI se hace evidente.</p>
            <div className="text-3xl font-extrabold text-white mb-8">150€</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-sm text-white"><Zap className="w-4 h-4 text-emerald-400" /> <strong>Sync cada 60s</strong></li>
              <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="w-4 h-4 text-emerald-400" /> Mayor volumen de items</li>
              <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="w-4 h-4 text-emerald-400" /> Alertas + Logs completos</li>
              <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="w-4 h-4 text-emerald-400" /> Soporte Prioritario</li>
            </ul>
            <button className="w-full py-3 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors">Solicitar Auditoría</button>
          </div>

          {/* Enterprise */}
          <div className="p-8 rounded-2xl bg-white border border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
            <p className="text-sm text-slate-500 mb-6">Catálogos grandes y multi-país.</p>
            <div className="text-3xl font-extrabold text-slate-900 mb-8">Custom</div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> Multi-país ilimitado</li>
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> SLA Formal</li>
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> Integraciones Custom</li>
              <li className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle className="w-4 h-4 text-slate-400" /> Soporte Dedicado</li>
            </ul>
            <button className="w-full py-3 rounded-lg border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50">Contactar Ventas</button>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Si tu stock cambia constantemente y dependes de PMax...</h2>
          <p className="text-lg text-slate-600 mb-10">No dejes que la latencia se coma tu margen. Descubre si estás pagando clics por productos agotados hoy mismo.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="px-8 py-4 bg-slate-900 text-white rounded-lg font-bold text-lg hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2">
               Solicitar Auditoría de Feed <ArrowRight className="w-5 h-5" />
             </button>
          </div>
          <p className="mt-6 text-xs text-slate-400 uppercase tracking-widest font-semibold">Sin compromiso • Setup rápido</p>
        </div>
      </section>

      {/* SIMPLE FOOTER */}
      <footer className="py-8 bg-slate-50 border-t border-slate-200 text-center text-sm text-slate-400">
        <p>&copy; {new Date().getFullYear()} OneFreshFeed. Todos los derechos reservados.</p>
      </footer>

    </div>
  );
};

export default OneFreshFeedLanding;