import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export function SEO({ 
  title = "FriendsZone Streaming | Filmes, Séries e Futebol ao Vivo em 4K", 
  description = "Acesse todos os streamings em um só lugar. Futebol ao vivo, lançamentos de filmes e séries sem travamentos. Teste agora o FriendsZone e pare de passar raiva.",
  keywords = "streaming, tv online, futebol ao vivo, filmes 4k, séries, friendszone, app de streaming, iptv, p2p, tv box, smart tv",
  image = "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop",
  url = "https://friendszone.com.br"
}: SEOProps) {
  
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://friendszone.com.br/#organization",
        "name": "FriendsZone Streaming",
        "url": url,
        "logo": {
          "@type": "ImageObject",
          "url": "https://friendszone.com.br/logo.png"
        },
        "sameAs": [
          "https://instagram.com/friendszone",
          "https://facebook.com/friendszone"
        ]
      },
      {
        "@type": "Product",
        "name": "FriendsZone Premium",
        "description": "Acesso unificado a serviços de streaming, canais de TV ao vivo, filmes e séries em 4K.",
        "image": image,
        "brand": {
          "@type": "Brand",
          "name": "FriendsZone"
        },
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "24.90",
          "highPrice": "147.00",
          "priceCurrency": "BRL",
          "offerCount": "3",
          "offers": [
            {
              "@type": "Offer",
              "name": "Plano Mensal",
              "price": "24.90",
              "priceCurrency": "BRL",
              "description": "Acesso mensal para 1 tela"
            },
            {
              "@type": "Offer",
              "name": "Plano Semestral",
              "price": "99.90",
              "priceCurrency": "BRL",
              "description": "Acesso semestral para 2 telas"
            },
            {
              "@type": "Offer",
              "name": "Plano Anual",
              "price": "147.00",
              "priceCurrency": "BRL",
              "description": "Acesso anual para 4 telas"
            }
          ]
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "1250"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Como recebo o acesso?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Após a confirmação do pagamento, você receberá automaticamente em seu e-mail e WhatsApp os dados de acesso e as instruções de instalação."
            }
          },
          {
            "@type": "Question",
            "name": "Funciona em quais dispositivos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Funciona em Smart TVs, TV Box, Celulares (Android e iOS), Computadores, Tablets e Chromecast."
            }
          },
          {
            "@type": "Question",
            "name": "Preciso de internet rápida?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Recomendamos uma internet de pelo menos 10MB para canais SD/HD e 30MB para canais 4K para uma experiência fluida."
            }
          },
          {
            "@type": "Question",
            "name": "Tem fidelidade?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Não! Você pode cancelar quando quiser, sem multas ou taxas extras."
            }
          }
        ]
      }
    ]
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content="FriendsZone Streaming" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="FriendsZone Streaming" />
      <meta property="og:locale" content="pt_BR" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      <link rel="canonical" href={url} />
      
      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}
