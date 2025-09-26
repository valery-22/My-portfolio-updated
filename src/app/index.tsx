// pages/index.tsx
import { NextSeo } from 'next-seo';

export default function Home() {
  return (
    <>
      <NextSeo
        title="Valery Hoyos | Full-Stack Engineer"
        description="Portfolio and projects of Valery Hoyos."
        canonical="https://valeryhoyos.com/"
        openGraph={{
          url: 'https://valeryhoyos.com/',
          title: 'Valery Hoyos | Full-Stack Engineer',
          description: 'Explore Valery Hoyos’ projects and software tools.',
          images: [
            {
              url: 'https://valeryhoyos.com/preview.png',
              width: 1200,
              height: 630,
              alt: 'Valery Hoyos Portfolio Preview',
            },
          ],
          site_name: 'Valery Hoyos',
        }}
        twitter={{
          handle: '@yourhandle',
          site: '@yourhandle',
          cardType: 'summary_large_image',
        }}
      />
    </>
  );
}

