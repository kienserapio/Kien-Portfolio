/** Outlets and organisations that featured Wika PH, as on wikaph.com. Only list coverage that happened. */
export type PressLogo = {
  name: string;
  src: string;
  /** Width ÷ height of the artwork. */
  aspect: number;
  /** Evens out marks that look heavier or lighter than their size. */
  weight?: number;
};

/** Grey copies at 3x the shown size, so the moving rows need no live filter. Originals sit one folder up. */
const at = (file: string) => `/press/logos/grey/${file}.webp`;

export const PRESS_LOGOS: PressLogo[] = [
  { name: "GMA Saksi", src: at("gma-saksi"), aspect: 2.01 },
  { name: "The Manila Times", src: at("manila-times"), aspect: 7.98 },
  { name: "DZMM TeleRadyo", src: at("dzmm-teleradyo"), aspect: 2.18, weight: 0.88 },
  { name: "The Philippine Star", src: at("philstar"), aspect: 2.47 },
  { name: "One PH", src: at("one-ph"), aspect: 1.3, weight: 0.9 },
  { name: "Mabuhay Canada", src: at("mabuhay-canada"), aspect: 4.88 },
  { name: "Radyo Magasin", src: at("radyo-magasin"), aspect: 1.43 },
  { name: "Iskolar ng Bayan", src: at("iskolar-ng-bayan"), aspect: 2.37 },
  { name: "Frequency", src: at("frequency"), aspect: 0.71 },
  { name: "ASES Manila", src: at("ases-manila"), aspect: 2.57 },
  { name: "Developer Camp", src: at("developer-camp"), aspect: 6.18 },
];
