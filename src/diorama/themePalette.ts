export type DioramaTheme = 'dark' | 'light'

export type ThemePalette = {
  background: number
  fog: number
  wallPrimary: number
  wallSecondary: number
  floor: number
  floorPlank: number
  trim: number
  rug: number
  rugBorder: number
  deskTop: number
  deskFrame: number
  ambientColor: number
  ambientIntensity: number
  hemiSky: number
  hemiGround: number
  hemiIntensity: number
  keyLightColor: number
  keyLightIntensity: number
  cyanFillIntensity: number
  violetFillIntensity: number
  lampIntensity: number
  neonEmissiveIntensity: number
}

export const DIORAMA_PALETTES: Record<DioramaTheme, ThemePalette> = {
  dark: {
    background: 0x060a14,
    fog: 0x060a14,
    wallPrimary: 0x131c2e,
    wallSecondary: 0x101827,
    floor: 0x1c1926,
    floorPlank: 0x241f31,
    trim: 0x25324b,
    rug: 0x17253b,
    rugBorder: 0x22d3ee,
    deskTop: 0x22293a,
    deskFrame: 0x111722,
    ambientColor: 0x3b4d71,
    ambientIntensity: 0.72,
    hemiSky: 0x38bdf8,
    hemiGround: 0x1a1326,
    hemiIntensity: 0.55,
    keyLightColor: 0x93c5fd,
    keyLightIntensity: 1.15,
    cyanFillIntensity: 2.2,
    violetFillIntensity: 1.85,
    lampIntensity: 2.8,
    neonEmissiveIntensity: 1.5,
  },
  light: {
    background: 0xe6eef8,
    fog: 0xe6eef8,
    wallPrimary: 0xf1f5f9,
    wallSecondary: 0xe2e8f0,
    floor: 0xd9c2a3,
    floorPlank: 0xcfb28c,
    trim: 0xcbd5e1,
    rug: 0x254061,
    rugBorder: 0x0891b2,
    deskTop: 0xf8fafc,
    deskFrame: 0x475569,
    ambientColor: 0xffffff,
    ambientIntensity: 0.95,
    hemiSky: 0xffffff,
    hemiGround: 0xd6c7b2,
    hemiIntensity: 0.9,
    keyLightColor: 0xfff7ed,
    keyLightIntensity: 1.9,
    cyanFillIntensity: 0.5,
    violetFillIntensity: 0.4,
    lampIntensity: 0.9,
    neonEmissiveIntensity: 0.75,
  },
}

export function readDocumentTheme(): DioramaTheme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('light') ? 'light' : 'dark'
}
