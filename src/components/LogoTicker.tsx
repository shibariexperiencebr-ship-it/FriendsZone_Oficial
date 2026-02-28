import { motion } from 'motion/react';

const LOGOS = [
  "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/11/Amazon_Prime_Video_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg", // Placeholder for Sky/Sports
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Paramount_Plus_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/b/b1/CNN.svg",
  "https://upload.wikimedia.org/wikipedia/commons/c/c0/Globo_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/0/05/Disney%2B_logo.svg"
];

export function LogoTicker() {
  return (
    <div className="bg-black/50 border-y border-white/5 py-8 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />
      
      <motion.div 
        className="flex gap-16 items-center whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          ease: "linear", 
          duration: 20 
        }}
      >
        {[...LOGOS, ...LOGOS].map((logo, idx) => (
          <div key={idx} className="w-32 h-12 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
            <img src={logo} alt="Partner Logo" className="max-w-full max-h-full object-contain invert" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
