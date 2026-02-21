import { Sparkles, Mic } from 'lucide-react';

export const SourceMaterial = ({ ideaText, setIdeaText }) => {
  return (
    <div className="bg-brand-surface border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-bold mb-4 flex items-center gap-2">
        <span className="text-brand-primary">01.</span> MATERIAL DE ORIGEN
      </h2>
      
      <div className="flex gap-2 mb-4">
        <button type="button" className="bg-brand-primary/20 text-brand-primary border border-brand-primary/50 px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
          <Sparkles size={16} /> Escribir Idea
        </button>
        <button type="button" className="text-gray-400 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
          <Mic size={16} /> Subir Audio
        </button>
      </div>

      <div className="relative">
        <textarea 
          className="w-full bg-brand-dark border border-gray-800 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors resize-none min-h-[120px]"
          placeholder="Describe tu idea para el video aquí... Por ejemplo: 'Un documental corto sobre la vida en Marte en el año 2100 con un tono cinematográfico'."
          value={ideaText}
          onChange={(e) => setIdeaText(e.target.value)}
        />
      </div>
    </div>
  );
};