import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-16 max-w-5xl mx-auto px-6 py-16">
      
      {/* ========== ENCABEZADO CON LOGO ========== */}
      <div className="text-center space-y-6 animate-fade-in">
        <div className="flex justify-center mb-6">
          <img 
            src="/Agile-Nurshing.png" 
            alt="Agile Nursing - Simulación Clínica" 
            className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-2xl"
          />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-slate-800">
          Simulación Clínica
        </h1>
        
        <p className="text-2xl text-slate-600 font-light max-w-3xl mx-auto">
          Emulación de bombas de infusión para la formación en enfermería
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <span className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
            🎓 Proyecto Educativo
          </span>
          <span className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
            🏥 Simulación sin Riesgo
          </span>
          <span className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
            🧪 Acceso Formativo
          </span>
        </div>
      </div>

      {/* ========== CONTEXTO DEL PROBLEMA ========== */}
      <div className="bg-white rounded-2xl p-10 md:p-12 shadow-xl border border-slate-200 space-y-8">
        
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
            <span className="w-1 h-8 bg-slate-400 rounded-full"></span>
            Contexto territorial
          </h2>
          
          <p className="text-lg text-slate-600 leading-relaxed">
            En numerosos departamentos rurales, los establecimientos de salud no disponen 
            de unidades de cuidados intensivos ni de equipamiento médico de alta complejidad. 
            Esta situación limita significativamente las oportunidades de formación práctica 
            del personal de enfermería en el manejo de dispositivos como las bombas de infusión.
          </p>
          
          <p className="text-lg text-slate-600 leading-relaxed">
            La brecha formativa resultante afecta la equidad en el acceso al conocimiento técnico 
            entre profesionales que se desempeñan en contextos urbanos de alta complejidad y 
            aquellos que trabajan en instituciones rurales o de menor nivel de complejidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 pt-4">
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <span className="text-2xl mb-3 block text-slate-600">🏔️</span>
            <h4 className="font-semibold text-slate-800 mb-1">Extensa ruralidad</h4>
            <p className="text-sm text-slate-600">
              Departamentos con redes de salud basadas en postas sanitarias y hospitales de baja complejidad.
            </p>
          </div>
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <span className="text-2xl mb-3 block text-slate-600">⚡</span>
            <h4 className="font-semibold text-slate-800 mb-1">Equipamiento limitado</h4>
            <p className="text-sm text-slate-600">
              Ausencia de bombas de infusión y otros dispositivos de alta complejidad para entrenamiento.
            </p>
          </div>
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
            <span className="text-2xl mb-3 block text-slate-600">📘</span>
            <h4 className="font-semibold text-slate-800 mb-1">Brecha formativa</h4>
            <p className="text-sm text-slate-600">
              Desigualdad en oportunidades de capacitación respecto de centros urbanos.
            </p>
          </div>
        </div>
      </div>

      {/* ========== EL PROYECTO ========== */}
      <div className="grid md:grid-cols-2 gap-8">
        
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center">
            <span className="text-2xl text-white">🎯</span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800">Objetivo general</h3>
          
          <p className="text-slate-600 leading-relaxed">
            Desarrollar un emulador digital del funcionamiento de una bomba de infusión, 
            destinado a la enseñanza del personal de enfermería en contextos donde 
            el acceso al equipamiento real es limitado o inexistente.
          </p>
          
          <div className="pt-4 space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-1">•</span>
              <span className="text-sm text-slate-600">Comprensión del funcionamiento general del dispositivo</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-1">•</span>
              <span className="text-sm text-slate-600">Herramienta accesible para contextos rurales</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-1">•</span>
              <span className="text-sm text-slate-600">Aprendizaje sin riesgo para pacientes</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-1">•</span>
              <span className="text-sm text-slate-600">Reducción de brechas formativas territoriales</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md space-y-4">
          <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center">
            <span className="text-2xl text-white">🛠️</span>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800">Descripción general</h3>
          
          <p className="text-slate-600 leading-relaxed">
            El emulador replica, a nivel conceptual y funcional, los principales componentes 
            y acciones de una bomba de infusión. Desarrollado con tecnologías web modernas, 
            permite la interacción con parámetros básicos y la observación del comportamiento 
            simulado del dispositivo.
          </p>
          
          <div className="pt-2">
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">Next.js</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">React</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">Tailwind CSS</span>
              <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">Arquitectura modular</span>
            </div>
          </div>
          
          <p className="text-xs text-slate-500 pt-4 border-t border-slate-200">
            ⚠️ Herramienta exclusivamente educativa. No apta para uso clínico.
          </p>
        </div>
      </div>

      {/* ========== APORTES PEDAGÓGICOS ========== */}
      <div className="bg-white rounded-2xl p-10 border border-slate-200 shadow-md">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
          <span className="w-1 h-8 bg-slate-400 rounded-full"></span>
          Aportes pedagógicos
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-slate-700">🧠</span>
            </div>
            <h4 className="font-semibold text-slate-800">Aprendizaje activo</h4>
            <p className="text-sm text-slate-600">
              Interacción directa con el sistema, observación y reflexión.
            </p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-slate-700">🛡️</span>
            </div>
            <h4 className="font-semibold text-slate-800">Sin riesgo clínico</h4>
            <p className="text-sm text-slate-600">
              Entorno seguro para la exploración y el error.
            </p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-slate-700">⚖️</span>
            </div>
            <h4 className="font-semibold text-slate-800">Equidad formativa</h4>
            <p className="text-sm text-slate-600">
              Acceso al conocimiento en contextos con recursos limitados.
            </p>
          </div>
          
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-slate-700">🔄</span>
            </div>
            <h4 className="font-semibold text-slate-800">Integración teoría-práctica</h4>
            <p className="text-sm text-slate-600">
              Vinculación de conceptos con situaciones simuladas.
            </p>
          </div>
        </div>
        
        <div className="mt-8 p-5 bg-slate-50 rounded-xl border-l-4 border-slate-500">
          <p className="text-slate-700 italic">
            "La emulación digital constituye una estrategia pedagógica reconocida en la formación en salud, 
            permitiendo la repetición de procedimientos y la exploración de escenarios que en la práctica real 
            pueden ser limitados o inaccesibles."
          </p>
        </div>
      </div>

      {/* ========== UTILIDAD EN CONTEXTOS RURALES ========== */}
      <div className="bg-slate-800 rounded-2xl p-10 text-white shadow-xl">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          
          <div className="md:w-2/3 space-y-4">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <span>🏞️</span> Utilidad en contextos rurales
            </h3>
            
            <p className="text-slate-200 leading-relaxed">
              En zonas sin unidades de cuidados intensivos, el acceso a tecnologías médicas avanzadas 
              para entrenamiento es limitado o inexistente. Este emulador se presenta como una 
              alternativa educativa viable que permite:
            </p>
            
            <ul className="space-y-2 text-slate-200">
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">•</span>
                Capacitar al personal sin necesidad de disponer de una bomba real.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">•</span>
                Reducir desigualdades formativas entre instituciones urbanas y rurales.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-slate-400 mt-1">•</span>
                Brindar herramientas de actualización profesional en entornos con recursos restringidos.
              </li>
            </ul>
          </div>
          
          <div className="md:w-1/3 flex justify-center">
            <div className="bg-slate-700/50 p-6 rounded-2xl border border-slate-600 text-center">
              <span className="text-5xl block mb-3">🏥</span>
              <p className="text-sm text-slate-300">
                Postas sanitarias · Hospitales de baja complejidad · Formación in situ
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========== PROYECCIÓN ========== */}
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-md">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
            <span className="text-2xl text-slate-600">📌</span>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Proyección y líneas de desarrollo</h3>
            
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-slate-400 mt-0.5">→</span>
                <span className="text-slate-600">Finalización e integración del backend</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-400 mt-0.5">→</span>
                <span className="text-slate-600">Nuevos escenarios educativos simulados</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-400 mt-0.5">→</span>
                <span className="text-slate-600">Adaptación a distintos niveles formativos</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-400 mt-0.5">→</span>
                <span className="text-slate-600">Articulación con instituciones de salud</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-200">
              Código fuente y documentación: proyecto educativo independiente. Desarrollo en curso.
            </p>
          </div>
        </div>
      </div>

      {/* ========== ACCESO AL SIMULADOR ========== */}
      <div className="text-center space-y-6 pt-8">
        <div className="flex justify-center">
          <img 
            src="/Agile-Nurshing.png" 
            alt="Agile Nursing" 
            className="w-32 h-32 object-contain opacity-50"
          />
        </div>
        
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Herramienta educativa desarrollada para la formación en enfermería, 
          con énfasis en contextos de baja complejidad y ruralidad.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link 
            href="/simulacion" 
            className="px-8 py-4 bg-slate-800 hover:bg-slate-900 text-white font-medium rounded-xl shadow-lg transition-all"
          >
            Acceder al emulador
          </Link>
          <Link 
            href="/tecnicas" 
            className="px-8 py-4 bg-white border border-slate-300 hover:border-slate-500 text-slate-700 font-medium rounded-xl shadow-sm transition-all"
          >
            Colocación del set
          </Link>
        </div>
        
        <p className="text-xs text-slate-400 pt-8 border-t border-slate-200 mt-8">
          Proyecto de simulación con fines educativos exclusivamente. No apto para uso clínico.  
          © {new Date().getFullYear()} – Agile Nursing · Emulador de bomba de infusión.
        </p>
      </div>

    </section>
  );
}