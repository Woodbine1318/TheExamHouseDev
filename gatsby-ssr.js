import React from 'react';
import { GlobalStyles } from './src/global.styles';

export const wrapRootElement = ({ element }) => (
  <>
    <GlobalStyles />
    {element}

    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-5MZV6SVR"
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="gtag-no-script"
      />
    </noscript>
  </>
);

export const onRenderBody = ({ setHeadComponents, setPostBodyComponents }) => {
  setHeadComponents([
    <link
      key="preload-rubik-latin"
      rel="preload"
      href="/fonts/rubik-latin-400-normal.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
  ]);

  setPostBodyComponents([
    <script
      key="gtm-deferred"
      // The Gatsby SSR API injects the Tag Manager snippet as inline HTML.
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: `window.dataLayer=window.dataLayer||[];
window.addEventListener('load',function(){
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-5MZV6SVR');
});`,
      }}
    />,
  ]);
};
