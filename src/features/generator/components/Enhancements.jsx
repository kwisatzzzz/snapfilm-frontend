import { Check } from 'lucide-react';

export const Enhancements = ({ enhancements, toggleEnhancement }) => {
  return (
    <div className="bg-brand-surface border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-bold mb-6 flex items-center gap-2">
        <span className="text-brand-primary">03.</span> MEJORAS DE PRODUCCIÓN
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button type="button" onClick={() => toggleEnhancement('subtitles')} className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${enhancements.subtitles ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-800 bg-brand-dark hover:border-gray-600'}`}>
          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${enhancements.subtitles ? 'bg-brand-primary border-brand-primary text-white' : 'border-gray-600 bg-transparent'}`}>{enhancements.subtitles && <Check size={14} strokeWidth={3} />}</div>
          <div><h3 className="text-white font-bold text-sm">Subtítulos</h3><p className="text-xs text-gray-500">Auto-generados</p></div>
        </button>

        <button type="button" onClick={() => toggleEnhancement('intro')} className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${enhancements.intro ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-800 bg-brand-dark hover:border-gray-600'}`}>
          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${enhancements.intro ? 'bg-brand-primary border-brand-primary text-white' : 'border-gray-600 bg-transparent'}`}>{enhancements.intro && <Check size={14} strokeWidth={3} />}</div>
          <div><h3 className="text-white font-bold text-sm">Incluir Intro</h3><p className="text-xs text-gray-500">Logo animado</p></div>
        </button>

        <button type="button" onClick={() => toggleEnhancement('outro')} className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${enhancements.outro ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-800 bg-brand-dark hover:border-gray-600'}`}>
          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${enhancements.outro ? 'bg-brand-primary border-brand-primary text-white' : 'border-gray-600 bg-transparent'}`}>{enhancements.outro && <Check size={14} strokeWidth={3} />}</div>
          <div><h3 className="text-white font-bold text-sm">Incluir Outro</h3><p className="text-xs text-gray-500">Call to action</p></div>
        </button>
      </div>
    </div>
  );
};