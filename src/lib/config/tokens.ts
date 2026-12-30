/**
 * AL-6061 Raw Aluminum × Anodized Obsidian Dual-Chassis Design Tokens
 * - 기본 섀시(AL-6061): 생 알루미늄(#F5F5F2) + 순흑 잉크(#121210) + 시그널 오렌지(#D93000 / 텍스트 #B52500) + OLED 스크린(#111317)
 * - 다크 섀시(Anodized Dark): 딥 옵시디언(#0E1116) + 슬레이트 잉크(#F8FAFC) + 시그널 오렌지(#DF3F0C / 텍스트 #FF875C)
 */
export const VESPER_TOKENS = {
  warmBraun: {
    canvas: '#F5F5F2',
    surface: '#EDEDEB',
    panel: '#FFFFFF',
    panelHover: '#FAFAF8',
    ink: '#121210',
    inkSub: '#44443E',
    muted: '#595952',
    rule: '#1E1E1C',
    accent: '#EE3700',
    accentBtn: '#D93000',
    accentBtnHover: '#BE2900',
    accentText: '#B52500',
    ok: '#0A6E3B',
    err: '#B42318'
  },
  espresso: {
    canvas: '#0E1116',
    surface: '#131820',
    panel: '#171D26',
    panelHover: '#1D2531',
    ink: '#F8FAFC',
    inkSub: '#CBD5E1',
    muted: '#94A3B8',
    rule: '#CBD5E1',
    accent: '#FF5A1F',
    accentBtn: '#DF3F0C',
    accentBtnHover: '#F24B16',
    accentText: '#FF875C',
    ok: '#4ADE80',
    err: '#FF6B63'
  },
  screen: {
    bg: '#111317',
    bar: '#181C22',
    console: '#0C0E11',
    gutter: '#0D0F13',
    ink: '#F4F6F9',
    muted: '#BCC7D6',
    scopeOrange: '#FF8A5B',
    scopeGreen: '#4ADE80'
  },
  headerHeightPx: 58,
  transitionMs: 140
} as const;

export type ChassisTheme = 'braun' | 'espresso';
