import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Maria Fernanda",
    role: "Cliente há 6 meses",
    text: "Finalmente consegui cancelar todas as outras assinaturas. A economia foi gigante e a qualidade é surpreendente!",
    image: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "João Fernandes",
    role: "Cliente há 1 ano",
    text: "O suporte é incrível e o conteúdo nunca para de chegar. Filmes de cinema na minha TV rapidinho.",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Ana Júlia",
    role: "Cliente há 3 meses",
    text: "Eu tinha medo de ser difícil de mexer, mas é super intuitivo. Meus filhos adoram os desenhos.",
    image: "https://i.pravatar.cc/150?img=9"
  },
  {
    name: "Carlos Ricardo",
    role: "Cliente há 8 meses",
    text: "Futebol sem travar era meu sonho. Agora assisto todos os jogos do meu time sem passar raiva.",
    image: "https://i.pravatar.cc/150?img=3"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#080808]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
          O que os clientes dizem sobre a <span className="text-blue-500">FriendsZone</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-blue-500/30 transition-colors">
              <div className="flex gap-1 text-yellow-500 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-300 text-sm mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
