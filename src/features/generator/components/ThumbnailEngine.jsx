import { ImageIcon } from 'lucide-react';

export const ThumbnailEngine = ({ thumbnailMode, setThumbnailMode, thumbnailPrompt, setThumbnailPrompt }) => {
  return (
    <div className="bg-brand-surface border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-bold mb-6 flex items-center gap-2">
        <span className="text-brand-primary">04.</span> THUMBNAIL ENGINE
      </h2>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 bg-brand-dark border-2 border-dashed border-gray-700 rounded-xl flex flex-col items-center justify-center min-h-[120px] text-brand-primary/50">
          <ImageIcon size={32} className="mb-2" />
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Miniatura</span>
        </div>

        <div className="w-full md:w-2/3 flex flex-col gap-4">
          <div className="flex bg-brand-dark p-1 rounded-lg border border-gray-800">
            <button type="button" onClick={() => setThumbnailMode('idea')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${thumbnailMode === 'idea' ? 'bg-brand-surface border border-brand-primary/50 text-brand-primary shadow-sm' : 'text-gray-500 hover:text-white'}`}>
              Basado en idea
            </button>
            <button type="button" onClick={() => setThumbnailMode('reference')} className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${thumbnailMode === 'reference' ? 'bg-brand-surface border border-brand-primary/50 text-brand-primary shadow-sm' : 'text-gray-500 hover:text-white'}`}>
              Referencia
            </button>
          </div>

          <input type="text" placeholder="Prompt para la miniatura..." value={thumbnailPrompt} onChange={(e) => setThumbnailPrompt(e.target.value)} className="w-full bg-brand-dark border border-gray-800 rounded-lg p-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-primary transition-colors" />
        </div>
      </div>
    </div>
  );
};