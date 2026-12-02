import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Meu Ritmo App · Instalação para Android e iPhone',
  description: 'Conheça as opções para instalar o Meu Ritmo no Android e adicionar o aplicativo à tela inicial do iPhone.',
  alternates: { canonical: 'https://meuritmo.net/download' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Meu Ritmo',
    title: 'Meu Ritmo App · Instalação',
    description: 'Veja as opções de instalação e escolha seu dispositivo.',
    url: 'https://meuritmo.net/download',
    images: [{url: '/opengraph-image', width: 1200, height: 630, alt: 'Meu Ritmo'}]
  }
};

export default function DownloadLayout({children}: {children: ReactNode}) {
  return <>{children}</>;
}
