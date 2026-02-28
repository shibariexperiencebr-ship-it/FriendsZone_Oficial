import { motion } from 'motion/react';

const MOVIES = [
  { title: "Oppenheimer", img: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
  { title: "Barbie", img: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg" },
  { title: "Avatar", img: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg" },
  { title: "Guardians", img: "https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg" },
  { title: "John Wick", img: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg" },
  { title: "Spider-Man", img: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg" },
];

const SERIES = [
  { title: "The Last of Us", img: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sWNhyhyJgw80apF.jpg" },
  { title: "Stranger Things", img: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
  { title: "House of Dragon", img: "https://image.tmdb.org/t/p/w500/1X4h40nqs18JQI0w1NSVzPDFPQo.jpg" },
  { title: "Succession", img: "https://image.tmdb.org/t/p/w500/7052IvQXNhzbJcNuQX5DlVS661y.jpg" },
  { title: "The Boys", img: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg" },
  { title: "Mandalorian", img: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg" },
];

export function ContentSlider({ title, type = 'movies' }: { title: string, type?: 'movies' | 'series' }) {
  // TODO: INTEGRATE IMDB API HERE
  // Instead of using the static MOVIES/SERIES arrays below, fetch data from IMDb API or TMDB API.
  // Example endpoint: https://api.themoviedb.org/3/trending/${type === 'movies' ? 'movie' : 'tv'}/week?api_key=YOUR_KEY
  
  const items = type === 'movies' ? MOVIES : SERIES;

  return (
    <section id="catalogo" className="py-16 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
          {title}
        </h3>
      </div>
      
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />
        
        <motion.div 
          className="flex gap-6 px-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 30 
          }}
          style={{ width: "fit-content" }}
        >
          {[...items, ...items, ...items].map((item, idx) => (
            <div key={idx} className="relative w-[160px] md:w-[200px] aspect-[2/3] rounded-xl overflow-hidden group flex-shrink-0 border border-white/10">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-bold text-sm">{item.title}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
