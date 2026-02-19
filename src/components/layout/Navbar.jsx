import { Play, Bell, User } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-brand-dark border-b border-brand-surface">
      
      {/* Implemento el área del logotipo utilizando un icono vectorial para asegurar escalabilidad en pantallas de alta resolución. */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-primary/20">
          <Play size={18} fill="currentColor" />
        </div>
        <span className="text-white font-bold text-xl tracking-wide">AI Video Gen</span>
      </div>

      {/* Configuro los enlaces de navegación principales. Los oculto en resoluciones menores (móviles) para optimizar el espacio visual. */}
      <div className="hidden md:flex items-center gap-8 text-sm text-gray-400 font-medium">
        <a href="#" className="hover:text-white transition-colors">Mis Proyectos</a>
        <a href="#" className="hover:text-white transition-colors">Explorar</a>
        <a href="#" className="hover:text-white transition-colors">Precios</a>
      </div>

      {/* Integro los controles interactivos del usuario: sistema de notificaciones y acceso al perfil personal. */}
      <div className="flex items-center gap-5">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-brand-surface border border-brand-accent/50 flex items-center justify-center text-gray-300">
          <User size={16} />
        </div>
      </div>

    </nav>
  );
};