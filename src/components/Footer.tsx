interface FooterProps {
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onOpenTerms, onOpenPrivacy }: FooterProps) {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter text-white">
            FRIENDS<span className="text-blue-500">ZONE</span>
          </div>
          
          <div className="text-gray-500 text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} FriendsZone Streaming. Todos os direitos reservados.</p>
            <div className="flex gap-4 justify-center md:justify-end mt-2">
              <button onClick={onOpenTerms} className="hover:text-white transition-colors">Termos de Uso</button>
              <button onClick={onOpenPrivacy} className="hover:text-white transition-colors">Privacidade</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
