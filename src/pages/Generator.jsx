import { useState } from 'react';
import { Zap } from 'lucide-react';
import axios from 'axios';

// 📦 Importamos todas nuestras piezas de dominio
import { SourceMaterial } from '../features/generator/components/SourceMaterial';
import { FormatStyle } from '../features/generator/components/FormatStyle';
import { Enhancements } from '../features/generator/components/Enhancements';
import { ThumbnailEngine } from '../features/generator/components/ThumbnailEngine';

export const Generator = () => {
  // --- 1. ESTADO DE LA APLICACIÓN (Single Source of Truth) ---
  const [ideaText, setIdeaText] = useState('');
  const [videoFormat, setVideoFormat] = useState('vertical');
  const [videoDuration, setVideoDuration] = useState(3);
  const [enhancements, setEnhancements] = useState({ subtitles: true, intro: false, outro: false });
  const [thumbnailMode, setThumbnailMode] = useState('idea');
  const [thumbnailPrompt, setThumbnailPrompt] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleEnhancement = (key) => setEnhancements(prev => ({ ...prev, [key]: !prev[key] }));

  // --- 2. MANEJADOR DE ENVÍO ---
  const handleGenerateVideo = async (e) => {
    e.preventDefault();
    if (!ideaText.trim()) return alert("Por favor, describe tu idea en el campo de texto antes de continuar.");
    
    setIsSubmitting(true);
    try {
      const response = await axios.post('http://localhost:3000/api/projects', {
        prompt: ideaText, format: videoFormat, duration: videoDuration,
        enhancements, thumbnail: { mode: thumbnailMode, prompt: thumbnailPrompt }, status: 'draft'
      });
      console.log("Respuesta del servidor:", response.data);
      alert("Conexión exitosa. Proyecto guardado en base de datos.");
      setIdeaText(''); setThumbnailPrompt('');
    } catch (error) {
      console.error("Fallo HTTP:", error);
      alert("Error de conexión. Verifica que el servidor backend esté en ejecución.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-8 flex flex-col min-h-[calc(100vh-73px)]">
      
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Generador de Video AI</h1>
        <p className="text-gray-400 text-sm">Configura tu proyecto y genera contenido de alta calidad en segundos.</p>
      </header>

      <form onSubmit={handleGenerateVideo} className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        
        {/* COLUMNA IZQUIERDA: FORMULARIO MODULARIZADO */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          <SourceMaterial ideaText={ideaText} setIdeaText={setIdeaText} />
          
          <FormatStyle videoFormat={videoFormat} setVideoFormat={setVideoFormat} videoDuration={videoDuration} setVideoDuration={setVideoDuration} />
          
          <Enhancements enhancements={enhancements} toggleEnhancement={toggleEnhancement} />
          
          <ThumbnailEngine thumbnailMode={thumbnailMode} setThumbnailMode={setThumbnailMode} thumbnailPrompt={thumbnailPrompt} setThumbnailPrompt={setThumbnailPrompt} />

          {/* ACCIÓN PRINCIPAL */}
          <div className="mt-4 mb-8">
            <button type="submit" disabled={isSubmitting} className="w-full bg-brand-primary hover:bg-brand-accent transition-colors text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.25)] disabled:opacity-50">
              <Zap fill="currentColor" size={20} />{isSubmitting ? 'PROCESANDO SOLICITUD...' : 'GENERAR VIDEO'}
            </button>
          </div>

        </div>

        {/* COLUMNA DERECHA: ESTADO LATERAL */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[150px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm">Contenedor: ESTADO DEL SISTEMA</span>
          </div>
          <div className="bg-brand-surface border border-gray-800 rounded-xl p-6 min-h-[300px] flex items-center justify-center">
            <span className="text-gray-500 font-medium text-sm">Contenedor: PROYECTOS RECIENTES</span>
          </div>
        </aside>

      </form>
    </div>
  );
};