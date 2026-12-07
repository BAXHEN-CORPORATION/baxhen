import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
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
