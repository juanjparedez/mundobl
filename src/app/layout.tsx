import type { Metadata, Viewport } from 'next';
import { AntdApp } from '@/lib/providers/AntdApp';
import { AntdStaticStyles } from '@/lib/providers/AntdStaticStyles';
import { ThemeProvider } from '@/lib/providers/ThemeProvider';
import { SessionProvider } from '@/lib/providers/SessionProvider';
import { LocaleProvider } from '@/lib/providers/LocaleProvider';
import { SpoilerFreeProvider } from '@/lib/providers/SpoilerFreeProvider';
import { ServiceWorkerRegistrar } from '@/components/ServiceWorkerRegistrar/ServiceWorkerRegistrar';
import { NavigationGuard } from '@/components/layout/NavigationGuard/NavigationGuard';
import { FirstVisitOnboarding } from '@/components/common/FirstVisitOnboarding/FirstVisitOnboarding';
import { JsonLd } from '@/components/seo/JsonLd';
import type { WebSite, Organization } from 'schema-dts';
import { CloudflareWebAnalytics } from '@/components/common/CloudflareWebAnalytics/CloudflareWebAnalytics';
import 'flag-icons/css/flag-icons.min.css';
import '@/styles/globals.css';
import { SettingsPanelProvider } from '@/lib/providers/SettingsPanelProvider';
import { ANTD_VARS_BOOT_SCRIPT } from '@/lib/antd-theme-vars';
import '@/styles/dark-mode-fixes.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://mundobl.com.ar'),
  title: {
    default: 'MundoBL - Catálogo de Series BL',
    template: '%s | MundoBL',
  },
  description:
    'Catálogo de series BL. Reseñas, calificaciones, episodios y seguimiento de series.',
  keywords: [
    'series BL',
    'Boys Love',
    'catálogo BL',
    'reseñas series',
    'series tailandesas',
    'series coreanas',
    'series japonesas',
    'dramas BL',
    'series LGBTQ+',
  ],
  verification: {
    google: 'Yp0Pjs7gScD3_wH8Za8VkiyA1tlnEIG6gjmKp_WcMyg',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: 'entertainment',
  authors: [{ name: 'MundoBL' }],
  creator: 'MundoBL',
  publisher: 'MundoBL',
  openGraph: {
    type: 'website',
    locale: 'es_LA',
    siteName: 'MundoBL',
    title: 'MundoBL - Catálogo de Series BL',
    description:
      'Catálogo de series BL. Reseñas, calificaciones y seguimiento.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MundoBL - Catálogo de Series BL',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MundoBL - Catálogo de Series BL',
    description:
      'Catálogo de series BL. Reseñas, calificaciones y seguimiento.',
    images: ['/images/og-image.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'MundoBL',
  },
  // Sin canonical ni hreflang aca: el layout raiz lo heredan las paginas que
  // no definen el suyo, y un canonical '/' les dice a Google que son copias
  // de la home. Cada pagina publica declara su propio canonical.
  alternates: {
    types: {
      'application/rss+xml': [
        { url: '/noticias/rss.xml', title: 'MundoBL - Noticias BL/GL' },
      ],
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      {
        url: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#141414',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning>
      <body>
        <link
          rel="preconnect"
          href="https://img.mundobl.com.ar"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://i.ytimg.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var ls=window.localStorage;function s(k,v,def){var raw=ls.getItem(k);if(raw&&v.indexOf(raw)>-1&&raw!==def){d.setAttribute('data-'+k.replace('theme-',''),raw)}}var t=ls.getItem('theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t);s('theme-tone',['default','warm','cool','contrast'],'default');s('theme-font',['system','serif','mono','dyslexic'],'system');s('theme-scale',['sm','md','lg','xl'],'md');s('theme-density',['compact','comfortable','spacious'],'comfortable');s('theme-motion',['auto','reduce'],'auto');s('theme-saver',['off','on'],'off');s('theme-shape',['round','soft','square'],'round');var sk=ls.getItem('theme-skin');if(sk&&['default','premium','sakura','midnight','journal','neon'].indexOf(sk)>-1)d.setAttribute('data-skin',sk);var av=JSON.parse(ls.getItem('theme-accent-vars')||'null');if(av&&typeof av.primary==='string'){var st=d.style;st.setProperty('--primary-color',av.primary);st.setProperty('--primary-color-hover',av.hover);st.setProperty('--primary-color-active',av.active);st.setProperty('--primary-color-outline',av.outline);st.setProperty('--text-on-primary',av.textOnPrimary)}}catch(e){}})();${ANTD_VARS_BOOT_SCRIPT}`,
          }}
        />
        <JsonLd<WebSite>
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
            description:
              'Catálogo de series BL (Boys Love), GL (Girls Love) y doramas asiáticos.',
            inLanguage: ['es'],
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate:
                  'https://mundobl.com.ar/catalogo?q={search_term_string}',
              },
              // @ts-expect-error query-input is valid JSON-LD but not yet typed in schema-dts
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <JsonLd<Organization>
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
            logo: 'https://mundobl.com.ar/icons/icon-512x512.png',
            description:
              'Comunidad y catálogo de series BL (Boys Love) y GL (Girls Love) con reseñas, calificaciones y seguimiento.',
          }}
        />
        <ServiceWorkerRegistrar />
        <NavigationGuard />
        <SessionProvider>
          <AntdStaticStyles />
          <LocaleProvider>
            <ThemeProvider>
              <SpoilerFreeProvider>
                <AntdApp>
                  <SettingsPanelProvider>
                    {children}
                    <FirstVisitOnboarding />
                  </SettingsPanelProvider>
                </AntdApp>
              </SpoilerFreeProvider>
            </ThemeProvider>
          </LocaleProvider>
        </SessionProvider>
        <CloudflareWebAnalytics />
      </body>
    </html>
  );
}
