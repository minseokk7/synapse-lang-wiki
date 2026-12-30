<script lang="ts">
  import { onMount } from 'svelte';

  interface Props {
    statusText: string;
    burstNonce: number;
    statusOk?: boolean;
  }

  const SCOPE_CONFIG = {
    burstDurationMs: 420,
    gridStepPx: 40,
    minWidthPx: 220,
    minHeightPx: 42
  } as const;

  let { statusText, burstNonce, statusOk = false }: Props = $props();

  let canvasEl = $state<HTMLCanvasElement | null>(null);
  let lastSeenNonce = 0;
  let triggerBurstFn: (() => void) | null = null;

  $effect(() => {
    if (burstNonce > lastSeenNonce) {
      lastSeenNonce = burstNonce;
      triggerBurstFn?.();
    }
  });

  onMount(() => {
    const canvas = canvasEl;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 320;
    let height = 44;

    const readThemePalette = () => {
      try {
        const styles = getComputedStyle(document.documentElement);
        return {
          orange: styles.getPropertyValue('--screen-scope-orange').trim() || '#ff8a5b',
          green: styles.getPropertyValue('--screen-scope-green').trim() || '#4ade80',
          grid: 'rgba(255, 255, 255, 0.06)'
        };
      } catch {
        return {
          orange: '#ff8a5b',
          green: '#4ade80',
          grid: 'rgba(255, 255, 255, 0.06)'
        };
      }
    };

    const resize = () => {
      try {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        width = Math.max(SCOPE_CONFIG.minWidthPx, Math.floor(rect.width));
        height = Math.max(SCOPE_CONFIG.minHeightPx, Math.floor(rect.height));
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } catch {
        // 캔버스 크기 측정 불가 환경 무시
      }
    };

    // 게슈탈트 상시 애니메이션 금지: 정적 스냅샷 + 사용자 조작 시 1회 짧은 버스트 후 정지
    const drawFrame = (phaseOffset: number, ampScale: number) => {
      const palette = readThemePalette();
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += SCOPE_CONFIG.gridStepPx) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, height * 0.56);
      ctx.lineTo(width, height * 0.56);
      ctx.stroke();

      // CH-B Emerald zero-leak rail
      ctx.beginPath();
      ctx.strokeStyle = palette.green;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.2;
      for (let x = 0; x <= width; x += 4) {
        const y = height * 0.78 + Math.sin(x * 0.03 + phaseOffset * 0.03) * (1.2 * ampScale);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // CH-A Damped SNN action-potential pulse snapshot
      ctx.beginPath();
      ctx.strokeStyle = palette.orange;
      ctx.lineWidth = 1.8;
      for (let x = 0; x <= width; x += 2) {
        const u = ((x + phaseOffset) * 0.032) % 7.5;
        let spike = 0;
        if (u > 1.2 && u < 1.95) {
          const dt = (u - 1.2) / 0.75;
          spike = Math.sin(dt * Math.PI * 2) * Math.exp(-dt * 2.2) * (14 * ampScale);
        } else if (u > 4.6 && u < 5.15) {
          const dt = (u - 4.6) / 0.55;
          spike = Math.sin(dt * Math.PI * 1.8) * Math.exp(-dt * 2.6) * (9 * ampScale);
        }
        const y = height * 0.56 - spike + Math.sin(x * 0.09 + phaseOffset * 0.04) * 1.2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const runOneShotBurst = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (reducedMotion) {
        drawFrame(0, 0.9);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / SCOPE_CONFIG.burstDurationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        drawFrame(eased * 120, 1.15 - 0.25 * eased);
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    triggerBurstFn = runOneShotBurst;

    const handleResize = () => {
      resize();
      drawFrame(0, 0.9);
    };

    resize();
    drawFrame(0, 0.9);
    window.addEventListener('resize', handleResize);

    return () => {
      triggerBurstFn = null;
      window.removeEventListener('resize', handleResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  });
</script>

<div class="border-t border-[var(--screen-line)] bg-[var(--screen-console)] px-4 py-2.5">
  <div class="mb-1.5 flex items-center justify-between gap-2 font-mono text-[11px]">
    <span class="shrink-0 font-semibold text-[var(--screen-scope-orange)]">
      SCOPE // 48kHz SNN · ZERO-LEAK
    </span>
    <span
      class={[
        'tabular truncate font-medium',
        statusOk ? 'text-[var(--screen-scope-green)]' : 'text-[var(--screen-muted)]'
      ]}
    >
      {statusText}
    </span>
  </div>
  <canvas
    bind:this={canvasEl}
    class="block h-11 w-full rounded-[3px]"
    aria-label="48kHz SNN oscilloscope response meter"
  ></canvas>
</div>
