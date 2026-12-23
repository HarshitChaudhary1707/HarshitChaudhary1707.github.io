import type { Metadata } from "next";
import { portfolio as p } from "./content";
import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./style.css";

export const metadata: Metadata = {
  metadataBase: new URL(p.url), title: p.title, description: p.about,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: p.title, description: p.about, url: p.url },
  twitter: { card: "summary", title: p.title, description: p.about }
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}"}}/></head><body>{children}</body></html>;
}
