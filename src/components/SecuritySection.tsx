import { ShieldCheck, Lock, UserCheck } from 'lucide-react';

export function SecuritySection() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#050505] to-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]" />
          
          <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-center relative z-10">
            <div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-blue-500 w-7 h-7" />
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                O seu momento de lazer é sagrado e a <span className="text-blue-500">segurança da sua família</span> também.
              </h2>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="mt-1">
                    <Lock size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Dados Criptografados</h4>
                    <p className="text-gray-400 text-sm">Não armazenamos dados sensíveis do seu cartão. Todo o processo é feito por gateways de pagamento certificados.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1">
                    <UserCheck size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Privacidade Total</h4>
                    <p className="text-gray-400 text-sm">Seus dados de navegação e o que você assiste são 100% privados e anônimos.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1">
                    <Lock size={20} className="text-gray-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Proteção +18</h4>
                    <p className="text-gray-400 text-sm">Controle parental completo com senha para bloquear conteúdos adultos e proteger sua família.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black/50 rounded-2xl p-6 border border-white/5 text-center">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" 
                alt="Secure Payment" 
                className="h-8 mx-auto mb-6 opacity-50 grayscale hover:grayscale-0 transition-all"
              />
              <div className="flex justify-center gap-4 mb-6">
                 {/* Mock Payment Icons */}
                 <div className="w-10 h-6 bg-gray-700 rounded" />
                 <div className="w-10 h-6 bg-gray-700 rounded" />
                 <div className="w-10 h-6 bg-gray-700 rounded" />
                 <div className="w-10 h-6 bg-gray-700 rounded" />
              </div>
              <p className="text-xs text-gray-500">
                Ambiente seguro certificado por SSL de 256 bits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
