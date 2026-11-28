import "./globals.css";
import FloatingV from "./FloatingV";
import BackgroundStage from "./BackgroundStage";
import Motion from "./Motion";

export const metadata = {
  title: "VALERIANO — Full-Stack Developer",
  description:
    "VALERIANO — crafting modern websites and thoughtful digital experiences with React, Next.js and Node.js.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "VALERIANO — Full-Stack Developer",
    description: "Modern websites. Thoughtful interfaces. Reliable applications.",
    type: "website"
  }
};

// Sets the saved (or OS) theme before first paint so there is no flash.
const themeInit = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem("vtheme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.theme=t;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("m-pre");try{if(!sessionStorage.getItem("vintro")){d.classList.add("m-intro");sessionStorage.setItem("vintro","1")}}catch(e){}setTimeout(function(){d.classList.remove("m-pre","m-intro")},4500)}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <link rel="preload" as="image" href="/images/bg/hero-dark.webp" media="(prefers-color-scheme: dark) and (min-width: 821px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/bg/hero-light.webp" media="(prefers-color-scheme: light) and (min-width: 821px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/bg/hero-dark-sm.webp" media="(prefers-color-scheme: dark) and (max-width: 820px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/bg/hero-light-sm.webp" media="(prefers-color-scheme: light) and (max-width: 820px)" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <BackgroundStage />
        {children}
        <FloatingV />
        <Motion />
      </body>
    </html>
  );
}
