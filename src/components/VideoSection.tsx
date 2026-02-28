import { Play } from 'lucide-react';

export function VideoSection() {
  return (
    <section id="como-funciona" className="py-24 relative">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Assista o vídeo abaixo e veja como a <span className="text-blue-500">FriendsZone</span> funciona
        </h2>

        <div className="relative max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 group cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1522869635100-1f4d061dd70f?q=80&w=1600&auto=format&fit=crop" 
            alt="Video Thumbnail" 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(37,99,235,0.6)] group-hover:scale-110 transition-transform duration-300">
              <Play fill="white" className="text-white w-8 h-8" />
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-left">
            <p className="text-white font-bold text-lg">Tour pela Plataforma</p>
            <p className="text-gray-400 text-sm">Veja como é fácil acessar seus conteúdos favoritos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
