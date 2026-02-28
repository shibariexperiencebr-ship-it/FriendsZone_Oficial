import { Check, Shield } from 'lucide-react';

const PLANS = [
  {
    name: "Mensal",
    price: "24,90",
    period: "/mês",
    features: ["1 Tela", "Qualidade HD/Full HD", "Canais, Filmes e Séries", "Suporte Prioritário"],
    highlight: false
  },
  {
    name: "Semestral",
    price: "99,90",
    period: "/6 meses",
    features: ["2 Telas Simultâneas", "Qualidade 4K Ultra HD", "Conteúdo Adulto (Opcional)", "Suporte VIP 24/7"],
    highlight: false
  },
  {
    name: "Anual",
    price: "147,00",
    period: "/ano",
    features: ["4 Telas Simultâneas", "Qualidade 4K HDR", "Todo o conteúdo liberado", "Economia de R$ 151,00"],
    highlight: true,
    badge: "MAIS VENDIDO"
  }
];

export function Pricing() {
  return (
    <section id="planos" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 bg-blue-900/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Escolha o seu plano</h2>
          <p className="text-gray-400">Cancele quando quiser. Sem fidelidade.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto items-center">
          {PLANS.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-6 md:p-8 rounded-3xl border transition-all duration-300 ${
                plan.highlight 
                  ? "bg-white/10 border-blue-500/50 shadow-[0_0_40px_rgba(37,99,235,0.2)] scale-100 md:scale-105 z-10 backdrop-blur-md order-first md:order-none mb-8 md:mb-0" 
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full tracking-wider shadow-lg">
                  {plan.badge}
                </div>
              )}

              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-sm text-gray-400 mb-1">R$</span>
                <span className="text-4xl font-black text-white">{plan.price}</span>
                <span className="text-gray-500 text-sm mb-1">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300 text-sm">
                    <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-blue-400" />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.highlight 
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                ASSINAR AGORA
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 max-w-2xl mx-auto text-center bg-black/40 border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Shield className="text-green-500 w-5 h-5" />
            <p className="text-white font-semibold">Compra 100% Segura</p>
          </div>
          <p className="text-gray-400 text-sm">
            Seu momento de lazer protegido com a segurança da sua compra. 
            Garantia de 7 dias ou seu dinheiro de volta.
          </p>
        </div>
      </div>
    </section>
  );
}
