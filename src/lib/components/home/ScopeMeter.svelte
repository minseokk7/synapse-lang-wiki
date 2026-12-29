<script lang="ts">
  import { onMount } from 'svelte';
  import { HOME_MOTION_CONFIG } from '../../config/homeMotion';

  interface Props {
    statusText: string;
    burstNonce: number;
    statusOk?: boolean;
  }

  let { statusText, burstNonce, statusOk = false }: Props = $props();

  let canvasEl = $state<HTMLCanvasElement | null>(null);
  let phase = 0;
  let burstEnergy = 0;
  let lastSeenNonce = 0;

  $effect(() => {
    if (burstNonce > lastSeenNonce) {
      lastSeenNonce = burstNonce;
      burstEnergy = 1.0;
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
    let height = 48;

    const readThemePalette = () => {
      try {
        const styles = getComputedStyle(document.documentElement);
        return {
          orange: styles.getPropertyValue('--screen-scope-orange').trim() || 'rgb(255, 106, 38)',
          green: styles.getPropertyValue('--screen-scope-green').trim() || 'rgb(56, 226, 125)',
          grid: 'rgba(243, 236, 224, 0.08)'
        };
      } catch {
        return {
          orange: 'rgb(255, 106, 38)',
          green: 'rgb(56, 226, 125)',
          grid: 'rgba(243, 236, 224, 0.08)'
        };
      }
    };

    const resize = () => {
      try {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        width = Math.max(220, Math.floor(rect.width));
        height = Math.max(44, Math.floor(rect.height));
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } catch {
        // 캔버스 크기 측정 불가 환경 무시
      }
    };

    const draw = () => {
      const palette = readThemePalette();
      ctx.clearRect(0, 0, width, height);

      // Graticule lines
      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 36) {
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
      ctx.globalAlpha = 0.48;
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += 4) {
        const y = height * 0.78 + Math.sin(x * 0.03 - phase * 1.1) * (1.2 + burstEnergy * 2.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // CH-A Damped SNN action-potential pulses
      ctx.beginPath();
      ctx.strokeStyle = palette.orange;
      ctx.lineWidth = burstEnergy > 0.15 ? 2.0 : 1.6;
      for (let x = 0; x <= width; x += 2) {
        const u = (x * 0.032 + phase * 1.6) % 7.5;
        let spike = 0;
        if (u > 1.2 && u < 1.95) {
          const dt = (u - 1.2) / 0.75;
          spike = Math.sin(dt * Math.PI * 2) * Math.exp(-dt * 2.2) * (14 + burstEnergy * 14);
        } else if (u > 4.6 && u < 5.15) {
          const dt = (u - 4.6) / 0.55;
          spike = Math.sin(dt * Math.PI * 1.8) * Math.exp(-dt * 2.6) * (9 + burstEnergy * 12);
        }
        const y =
          height * 0.56 - spike + Math.sin(x * 0.14 + phase * 2.2) * (0.7 + burstEnergy * 1.5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (!reducedMotion) {
        phase += HOME_MOTION_CONFIG.scopePhaseStep;
        burstEnergy = Math.max(0, burstEnergy * HOME_MOTION_CONFIG.scopeBurstDecay);
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  });
</script>

<div class="border-b border-[var(--screen-line)] bg-[var(--screen-console)] px-3.5 py-2">
  <div class="mb-1 flex items-center justify-between gap-2 font-mono text-[10px]">
    <span class="shrink-0 font-semibold text-[var(--screen-scope-orange)]">
      SCOPE // 48kHz SNN · ZERO-LEAK
    </span>
    <span
      class={[
        'tabular truncate',
        statusOk ? 'text-[var(--screen-scope-green)]' : 'text-[var(--screen-muted)]'
      ]}
    >
      {statusText}
    </span>
  </div>
  <canvas
    bind:this={canvasEl}
    class="block h-12 w-full"
    aria-label="Live 48kHz SNN oscilloscope meter"
  ></canvas>
</div>
