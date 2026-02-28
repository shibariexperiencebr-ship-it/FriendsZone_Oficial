import { TrendingDown, AlertCircle } from 'lucide-react';

export function ProblemSection() {
  return (
    <section className="py-20 bg-[#080808] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 font-bold text-xs uppercase tracking-wider mb-6">
            <AlertCircle size={14} />
            A verdade que não te contam
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
            Eles fatiaram os campeonatos e os filmes de propósito para <span className="text-blue-500">arrancar o máximo de dinheiro</span> possível do seu bolso todos os meses.
          </h2>
          
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Para assistir tudo o que você gosta hoje, você precisa assinar 5 ou 6 serviços diferentes. 
            No final do mês, a conta chega e você percebe que está pagando uma fortuna por conteúdo que mal consegue assistir.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/20 rounded-3xl p-8 md:p-12 max-w-3xl mx-auto relative overflow-hidden group hover:border-blue-500/40 transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingDown size={120} className="text-blue-500" />
          </div>
          
          <div className="relative z-10 text-center">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
              O modelo antigo de entretenimento é um <span className="text-blue-500">ralo de dinheiro</span>
            </h3>
            <p className="text-gray-400 mb-8">
              Somando todas as assinaturas (Netflix, Prime, HBO, Premiere, Combate...), você gasta mais de:
            </p>
            
            <div className="inline-block relative">
              <span className="text-5xl md:text-7xl font-black text-white tracking-tighter">
                R$ 1.800,00<span className="text-2xl text-blue-500 align-top">+</span>
              </span>
              <div className="text-sm text-gray-500 mt-2 font-mono uppercase tracking-widest">Por ano da sua conta</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
