/* ============ 1. CONFIGURAÇÃO (window.AlienThemeConfig sobrescreve os padrões) ============ */
const D = {
  primaryColor: '#00AFFF', secondaryColor: '#00F0FF', backgroundColor: '#000000', surfaceColor: '#050b18',
  textColor: '#dbe9ff', glow: 1, animationSpeed: 1, shipScale: 1, particles: 36, alertTime: 1600, overloadTime: 1300, explosionTime: 1000,
  entrySpeed: 1, travelSpeed: 1, abductionSpeed: 1, engineGlow: 1, beamIntensity: 1, glitchIntensity: 1,
  restoreEffect: 'materialize', pulse: true, energy: true, shake: true, iconStyle: 'classic', returnIcon: 'sun', buttonColor: '', buttonGlow: 0,
  glitch: true, explosion: true, soundEnabled: false,
  position: 'bottom-right', size: 56, offset: 20, shape: 'circle',
  persist: true, storageKey: 'alien-theme', defaultTheme: 'light',
  respectReducedMotion: true, exclude: [],
  texts: { alert: 'SINAL EXTRATERRESTRE DETECTADO', overload: 'SOBRECARGA',
           extra: ['ENERGIA CRÍTICA', 'SISTEMA INSTÁVEL', 'FALHA NO NÚCLEO'] }
};
const U = window.AlienThemeConfig || {};
const C = Object.assign({}, D, U, { texts: Object.assign({}, D.texts, U.texts) });
C.animationSpeed = Math.max(0.25, Math.min(3, +C.animationSpeed || 1));
const P = C.primaryColor, S2 = C.secondaryColor, G = +C.glow || 1;
const BC = C.buttonColor || P, BG = +C.buttonGlow || G, EG = +C.engineGlow, BI = +C.beamIntensity, GI = +C.glitchIntensity;
const ES = +C.entrySpeed || 1, TS = +C.travelSpeed || 1, AS = +C.abductionSpeed || 1;
const T = ms => ms / C.animationSpeed;               // tempo ajustado pela velocidade geral
const root = document.documentElement;
