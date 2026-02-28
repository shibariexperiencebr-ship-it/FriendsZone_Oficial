import { CreditCard, Cpu, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function StepsSection() {
  const steps = [
    {
      icon: CreditCard,
      title: "Pagamento",
      desc: "Faça o pagamento via PIX ou Cartão com aprovação imediata."
    },
    {
      icon: Cpu,
      title: "Sistema Inteligente",
      desc: "Nosso sistema processa seu pedido em milissegundos."
    },
    {
      icon: MessageCircle,
      title: "Receba no WhatsApp",
      desc: "Seu acesso chega automaticamente no seu Zap e E-mail."
    }
  ];

  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            COMPRA AUTOMÁTICA - <span className="text-blue-500">ENTREGA IMEDIATA</span>
          </h2>
          <p className="text-gray-400">Sem espera, sem conversinha. Pagou, recebeu.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 z-0" />

          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-[#111] border border-blue-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(37,99,235,0.1)] group-hover:scale-110 group-hover:border-blue-500 group-hover:shadow-[0_0_50px_rgba(37,99,235,0.3)] transition-all duration-300">
                <step.icon size={40} className="text-blue-500" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm max-w-[250px]">{step.desc}</p>

              {/* Step Number Badge */}
              <div className="absolute top-0 right-[calc(50%-40px)] w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm border-4 border-[#0a0a0a]">
                {i + 1}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-green-400 bg-green-400/10 px-4 py-2 rounded-lg text-sm font-medium animate-pulse">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            Sistema operando normalmente: Entregas em menos de 30 segundos
          </div>
        </div>
      </div>
    </section>
  );
}
