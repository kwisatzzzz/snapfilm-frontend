import { Smartphone, Monitor } from 'lucide-react';

export const FormatStyle = ({ videoFormat, setVideoFormat, videoDuration, setVideoDuration }) => {
  return (
    <div className="bg-brand-surface border border-gray-800 rounded-xl p-6">
      <h2 className="text-white font-bold mb-6 flex items-center gap-2">
        <span className="text-brand-primary">02.</span> FORMATO Y ESTILO
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button type="button" onClick={() => setVideoFormat('vertical')} className={`flex flex-col items-start p-5 rounded-xl border text-left transition-all ${videoFormat === 'vertical' ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-800 bg-brand-dark hover:border-gray-600'}`}>
          <div className={`mb-3 ${videoFormat === 'vertical' ? 'text-brand-primary' : 'text-gray-500'}`}>
            <Smartphone size={24} />
          </div>
          <h3 className="text-white font-bold mb-1">TikTok / Shorts</h3>
          <p className="text-xs text-gray-500">Vertical (9:16)</p>
        </button>

        <button type="button" onClick={() => setVideoFormat('horizontal')} className={`flex flex-col items-start p-5 rounded-xl border text-left transition-all ${videoFormat === 'horizontal' ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-800 bg-brand-dark hover:border-gray-600'}`}>
          <div className={`mb-3 ${videoFormat === 'horizontal' ? 'text-brand-primary' : 'text-gray-500'}`}>
            <Monitor size={24} />
          </div>
          <h3 className="text-white font-bold mb-1">YouTube Classic</h3>
          <p className="text-xs text-gray-500">Horizontal (16:9)</p>
        </button>
      </div>

      <div>
        <div className="flex justify-between text-sm mb-4">
          <span className="text-white font-bold">Duración del video</span>
          <span className="text-brand-primary font-bold bg-brand-primary/20 px-3 py-1 rounded-md">
            {videoDuration}:00 min
          </span>
        </div>
        <input type="range" min="1" max="5" step="1" value={videoDuration} onChange={(e) => setVideoDuration(e.target.value)} className="w-full accent-brand-primary h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer" />
        <div className="flex justify-between text-xs text-gray-600 mt-2 font-bold tracking-wider">
          <span>1 MIN</span>
          <span>5 MIN</span>
        </div>
      </div>
    </div>
  );
};