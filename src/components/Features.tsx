import { AlertTriangle, Clock } from 'lucide-react';

export function Features() {
  return (
    <section id="beneficios" className="py-20 bg-gradient-to-b from-transparent to-blue-900/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(239,68,68,0.2)]">
              <AlertTriangle className="text-red-500 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Pagar caro para ser feito de bobo na própria sala é o limite!
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              Chega de mensalidades abusivas que somadas ultrapassam R$ 300,00 por mês. 
              Tenha acesso a tudo por um valor justo e acessível.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-colors group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <Clock className="text-blue-500 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Pior que o travamento é o delay absurdo.
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              Nossa infraestrutura de alta performance garante que você grite "GOL" junto com o vizinho, 
              sem atrasos e sem travamentos irritantes.
            </p>
          </div>
        </div>
        
        <div className="mt-16 text-center">
           <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold tracking-wide shadow-lg shadow-blue-900/20">
             <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]" />
             COMPRA AUTOMÁTICA - ENTREGA IMEDIATA
           </div>
        </div>
      </div>
    </section>
  );
}
