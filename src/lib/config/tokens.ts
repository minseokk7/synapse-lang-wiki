/**
 * Braun × Analog Silicon Instrument Dual-Chassis Design Tokens
 * - 기본 섀시(Warm Braun): 파치먼트(#EFE9DC) + 에스프레소 브라운 잉크(#241913) + 테라코타(#C8420C) + 에스프레소 계측 스크린(#17110D)
 * - 다크 섀시(Espresso): 딥 에스프레소(#15100C) + 웜 크림 잉크(#F2EBE0) + 포스포 오렌지(#FF621F)
 */
export const VESPER_TOKENS = {
  warmBraun: {
    canvas: '#EFE9DC',
    surface: '#E4DCCB',
    panel: '#F6F2E8',
    panelHover: '#DDD3BF',
    ink: '#241913',
    inkSub: '#47362B',
    muted: '#695446',
    rule: '#2B1E16',
    accent: '#C8420C',
    accentBtn: '#B53806',
    accentBtnHover: '#9A2E04',
    accentText: '#B83A08',
    ok: '#146C3A',
    err: '#B42318'
  },
  espresso: {
    canvas: '#15100C',
    surface: '#1D1611',
    panel: '#221A14',
    panelHover: '#2D221A',
    ink: '#F2EBE0',
    inkSub: '#D3C6B5',
    muted: '#A69582',
    rule: '#E6DAC7',
    accent: '#FF621F',
    accentBtn: '#C4410A',
    accentBtnHover: '#A83607',
    accentText: '#FF8247',
    ok: '#38E27D',
    err: '#FF6B63'
  },
  screen: {
    bg: '#17110D',
    bar: '#211812',
    console: '#110C09',
    gutter: '#140F0B',
    ink: '#F3ECE0',
    muted: '#B3A392',
    scopeOrange: '#FF6A26',
    scopeGreen: '#38E27D'
  },
  headerHeightPx: 56,
  transitionMs: 150
} as const;

export type ChassisTheme = 'braun' | 'espresso';
