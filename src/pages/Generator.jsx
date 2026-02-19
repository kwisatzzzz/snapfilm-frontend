import { Zap } from 'lucide-react';

export const Generator = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col min-h-[calc(100vh-73px)]">
      
      {/* Encabezado principal */}
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Generador de Video AI</h1>
        <p className="text-gray-400 text-sm">Configura tu proyecto y genera contenido de alta calidad en segundos.</p>
      </header>

      {/* Grilla principal de contenido. Usamos flex-1 para empujar el footer hacia abajo. */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        
        {/* Columna Izquierda: Formularios y CTA */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[250px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: 01. MATERIAL DE ORIGEN</span>
          </div>

          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[180px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: 02. FORMATO Y ESTILO</span>
          </div>

          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[140px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: 03. MEJORAS DE PRODUCCIÓN</span>
          </div>

          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[180px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: 04. THUMBNAIL ENGINE</span>
          </div>

          {/* Área del botón principal y texto de estimación */}
          <div className="mt-4 mb-8">
            <button className="w-full bg-brand-primary hover:bg-brand-accent transition-colors text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.25)]">
              <Zap fill="currentColor" size={20} />
              GENERAR VIDEO
            </button>
            <p className="text-center text-xs text-gray-600 mt-4 tracking-widest font-semibold">
              ESTIMADO: 2-3 MINUTOS DE PROCESAMIENTO AI
            </p>
          </div>

        </div>

        {/* Columna Derecha: Estado e Historial */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[150px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: ESTADO DEL SISTEMA</span>
          </div>

          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[300px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm tracking-wide">Contenedor: PROYECTOS RECIENTES</span>
          </div>

        </aside>

      </div>

      {/* Footer Técnico Específico de la Aplicación */}
      <footer className="mt-8 pt-6 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-bold tracking-widest uppercase">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <span className="w-3 h-3 rounded-full border border-gray-600 flex items-center justify-center text-[8px]">✓</span>
          SECURE PROCESSING WITH NEUROGEN ENGINE V4.2
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-400 transition-colors">DOCUMENTATION</a>
          <a href="#" className="hover:text-gray-400 transition-colors">API ACCESS</a>
          <a href="#" className="hover:text-gray-400 transition-colors">TERMS OF SERVICE</a>
        </div>
      </footer>

    </div>
  );
};