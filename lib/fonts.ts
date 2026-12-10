import {
  Inter,
  Barlow_Condensed,
  Noto_Nastaliq_Urdu,
  Noto_Sans_Arabic,
  Oswald,
  Montserrat,
  Roboto_Slab,
  Playfair_Display,
  Roboto,
  Open_Sans,
  Source_Sans_3,
  Schibsted_Grotesk,
} from 'next/font/google';

/*
 * Default fonts (preloaded). The other fonts are choices in the admin Designer page.
 * They are declared here so they can be switched without a code change, but they are
 * not preloaded: a visitor's browser only downloads a font that the page actually uses.
 * The list of choices lives in lib/theme/options.ts — keep both in sync.
 */

export const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const fontBarlow = Barlow_Condensed({
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
});

export const fontUrdu = Noto_Nastaliq_Urdu({
  weight: ['400', '600', '700'],
  subsets: ['arabic'],
  variable: '--font-urdu',
  display: 'swap',
  // Not preloaded: English pages must not download it. Urdu pages fetch it when text needs it.
  preload: false,
});

export const fontArabicFallback = Noto_Sans_Arabic({
  weight: ['400', '600', '700'],
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
  preload: false,
});

/* --- Optional heading fonts --- */
const fontOswald = Oswald({ subsets: ['latin'], variable: '--font-oswald', display: 'swap', preload: false });
const fontMontserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap', preload: false });
const fontRobotoSlab = Roboto_Slab({ subsets: ['latin'], variable: '--font-roboto-slab', display: 'swap', preload: false });
const fontPlayfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap', preload: false });

/* --- Optional body fonts --- */
const fontRoboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
});
const fontOpenSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans', display: 'swap', preload: false });
const fontSourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap', preload: false });

/* --- Home page product hero (components/site/hero) --- */
const fontHero = Schibsted_Grotesk({
  weight: 'variable',
  subsets: ['latin'],
  variable: '--font-hero',
  display: 'swap',
  preload: false,
});

/** All font CSS variables, for the className of <html>. */
export const fontVariables = [
  fontInter,
  fontBarlow,
  fontUrdu,
  fontArabicFallback,
  fontOswald,
  fontMontserrat,
  fontRobotoSlab,
  fontPlayfair,
  fontRoboto,
  fontOpenSans,
  fontSourceSans,
  fontHero,
]
  .map((f) => f.variable)
  .join(' ');
