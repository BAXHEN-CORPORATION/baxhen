import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      ...['', 'curriculo', 'curriculo-simples', 'exemplos-de-curriculo', 'curriculo-sem-experiencia', 'curriculo-para-estagio', 'curriculo-online-gratis', 'curriculo-europass', 'diario-de-estagio', 'revisao-curriculo', 'app-diario-profissional', 'privacidade', 'sobre'].map((slug) => ({
        source: `/primeiro-contrato${slug ? `/${slug}` : ''}`,
        destination: `https://websites.baxhen.com/primeiro-contrato${slug ? `/${slug}` : ''}/index.html`,
      })),
      { source: '/primeiro-contrato/:path+', destination: 'https://websites.baxhen.com/primeiro-contrato/:path+' },
      ...["", "how-e-leiloes-works", "property-auctions", "rural-land-auctions", "e-leiloes-registration", "auction-risks", "private-negotiation", "auction-purchase-costs", "e-leiloes-vs-tax-auctions", "car-auctions", "e-leiloes-guide", "auction-consulting", "about", "contact"].map((slug) => ({
        source: `/auctions-portugal${slug ? `/${slug}` : ''}`,
        destination: `https://websites.baxhen.com/auctions-portugal${slug ? `/${slug}` : ''}/index.html`,
      })),
      { source: '/auctions-portugal/:path+', destination: 'https://websites.baxhen.com/auctions-portugal/:path+' },
      ...['', 'e-leiloes-como-funciona', 'leiloes-imoveis', 'terrenos-rusticos', 'e-leiloes-registo', 'riscos-leiloes', 'negociacao-particular', 'custos-comprar-leilao', 'e-leiloes-ou-financas', 'leiloes-carros', 'guia-e-leiloes', 'consultoria-leiloes', 'sobre', 'contactos'].map((slug) => ({
        source: `/leiloes-portugal${slug ? `/${slug}` : ''}`,
        destination: `https://websites.baxhen.com/leiloes-portugal${slug ? `/${slug}` : ''}/index.html`,
      })),
      {
        source: '/leiloes-portugal/:path+',
        destination: 'https://websites.baxhen.com/leiloes-portugal/:path+',
      },
      {
        source: "/the-best-way-to-grow-in-life",
        destination: "https://websites.baxhen.com/the-best-way-to-grow-in-life/index.html",
      },
      {
        source: "/the-best-way-to-grow-in-life/:path+",
        destination: "https://websites.baxhen.com/the-best-way-to-grow-in-life/:path+",
      },
      {
        source: "/a-melhor-forma-de-crescer-na-vida",
        destination: "https://websites.baxhen.com/a-melhor-forma-de-crescer-na-vida/index.html",
      },
      {
        source: "/a-melhor-forma-de-crescer-na-vida/:path+",
        destination: "https://websites.baxhen.com/a-melhor-forma-de-crescer-na-vida/:path+",
      },
      {
        source: "/udemy-caption-kit",
        destination: "https://websites.baxhen.com/udemy-caption-kit/index.html",
      },
      {
        source: "/udemy-caption-kit/en",
        destination: "https://websites.baxhen.com/udemy-caption-kit/index.html",
      },
      {
        source: "/udemy-caption-kit/:path+",
        destination: "https://websites.baxhen.com/udemy-caption-kit/:path+",
      },
    ];
  },
};

export default nextConfig;
