import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAQS = [
  {
    q: "Como recebo o acesso?",
    a: "Após a confirmação do pagamento, você receberá automaticamente em seu e-mail e WhatsApp os dados de acesso e as instruções de instalação."
  },
  {
    q: "Funciona em quais dispositivos?",
    a: "Funciona em Smart TVs, TV Box, Celulares (Android e iOS), Computadores, Tablets e Chromecast. Temos aplicativos próprios para a maioria dos sistemas."
  },
  {
    q: "Preciso de internet rápida?",
    a: "Recomendamos uma internet de pelo menos 10MB para canais SD/HD e 30MB para canais 4K para uma experiência fluida e sem travamentos."
  },
  {
    q: "Tem fidelidade?",
    a: "Não! Você pode cancelar quando quiser, sem multas ou taxas extras. Você é livre para ir e vir quando desejar."
  },
  {
    q: "Posso testar antes de comprar?",
    a: "Sim! Oferecemos um período de teste gratuito para você conhecer nossa qualidade. Entre em contato pelo WhatsApp para solicitar."
  },
  {
    q: "Quais formas de pagamento aceitam?",
    a: "Aceitamos PIX (aprovação imediata), Cartão de Crédito e Boleto Bancário. A liberação via PIX e Cartão é automática 24h por dia."
  },
  {
    q: "O suporte funciona nos finais de semana?",
    a: "Sim! Nosso suporte técnico funciona todos os dias, incluindo sábados, domingos e feriados, para garantir que você não perca nenhum lance."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">Dúvidas Frequentes</h2>
        <p className="text-gray-400 text-center mb-12">Tire suas dúvidas sobre o melhor serviço de streaming</p>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div 
              key={i} 
              className="border border-white/10 rounded-xl bg-white/5 overflow-hidden transition-all duration-300 hover:border-blue-500/30"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-white text-lg pr-4">{faq.q}</span>
                {openIndex === i ? <ChevronUp className="text-blue-500 flex-shrink-0" /> : <ChevronDown className="text-gray-500 flex-shrink-0" />}
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
