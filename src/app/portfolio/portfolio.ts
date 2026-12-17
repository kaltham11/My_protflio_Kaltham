import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, signal, viewChild } from '@angular/core';
import { LangService } from './lang';
import { links, tech } from './content';
import type { GlassScene } from './glass-scene';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.html',
})
export class Portfolio {
  protected readonly i18n = inject(LangService);
  protected readonly t = this.i18n.t;
  protected readonly links = links;
  protected readonly tech = tech;
  protected readonly sections = ['home', 'about', 'services', 'skills', 'work', 'experience', 'contact'] as const;
  protected active = 'home';
  /** which projects are shown: front-end or back-end */
  protected readonly tab = signal<'fe' | 'be'>('fe');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('gl');
  private scene?: GlassScene;
  private counted = new WeakSet<Element>();
  private ticking = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    const onScroll = () => {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(() => { this.ticking = false; this.update(); });
    };
    afterNextRender(() => {
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      this.update();
      // the 3D scene is loaded on its own, after the page is already visible
      import('./glass-scene').then(({ GlassScene }) => {
        try { this.scene = new GlassScene(this.canvas().nativeElement, () => this.i18n.isAr()); } catch { /* no WebGL: the page still works */ }
      });
    });
    // re-run the scroll animation after the language (and the text) changes
    effect(() => { this.i18n.lang(); requestAnimationFrame(() => this.update()); });
    destroyRef.onDestroy(() => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      this.scene?.dispose();
    });
  }

  protected setTab(v: 'fe' | 'be') {
    this.tab.set(v);
    requestAnimationFrame(() => this.update());
  }

  protected navLabel(id: string) {
    return (this.t().nav as Record<string, string>)[id];
  }

  private update() {
    const root = this.host.nativeElement, y = scrollY, H = innerHeight;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (v: number) => 1 - Math.pow(1 - v, 3);
    const p = clamp(y / (H * 0.75));

    // the name grows as you scroll down, while the rest of the hero lifts away
    const name = root.querySelector<HTMLElement>('.name');
    if (name) {
      name.style.transform = `translateY(${-p * 40}px) scale(${1 + ease(p) * 1.35})`;
      name.style.opacity = String(1 - clamp((p - 0.55) / 0.45));
    }
    root.querySelectorAll<HTMLElement>('.hero-fx').forEach((el) => {
      const k = clamp(p * Number(el.dataset['f'] ?? 1));
      el.style.opacity = String(1 - k);
      el.style.transform = `translateY(${-k * 60}px)`;
    });

    // scroll-linked motion, in both directions: blocks grow / slide / pop in as they enter,
    // and shrink and fade a little as they leave at the top
    const rtl = this.i18n.isAr() ? -1 : 1, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.querySelectorAll<HTMLElement>('.rv').forEach((el) => {
      const r = el.getBoundingClientRect(), d = Number(el.dataset['d'] ?? 0), kind = el.dataset['a'] ?? 'grow';
      const k = ease(clamp((H - r.top - d) / (H * 0.45)));               // 0 → 1 while entering from the bottom
      const x = clamp((H * 0.22 - r.bottom) / (H * 0.45));               // 0 → 1 while leaving at the top
      let tx = 0, ty = 0, sc = 1, rot = 0;
      switch (kind) {
        case 'left': tx = -(1 - k) * 140 * rtl; sc = 0.9 + 0.1 * k; break;
        case 'right': tx = (1 - k) * 140 * rtl; sc = 0.9 + 0.1 * k; break;
        case 'up': ty = (1 - k) * 110; sc = 0.85 + 0.15 * k; break;
        case 'pop': sc = 0.45 + 0.55 * k; rot = (1 - k) * -10 * rtl; ty = (1 - k) * 40; break;
        case 'zoom': sc = 0.7 + 0.3 * k; ty = (1 - k) * 80; break;
        default: sc = 0.82 + 0.18 * k; ty = (1 - k) * 70;
      }
      if (still) { tx = ty = rot = 0; sc = 1; }
      sc *= still ? 1 : 1 - 0.12 * x;                                                // shrink when leaving
      ty -= x * 40;
      el.style.opacity = still ? '1' : String(k * (1 - 0.55 * x));
      el.style.transform = `translate(${tx}px, ${ty}px) scale(${sc}) rotate(${rot}deg)`;
      if (k > 0.6) el.querySelectorAll<HTMLElement>('[data-count]').forEach((c) => this.count(c));
    });

    // project cards: grow in from below, stick, then shrink and dim as the next one covers them
    const cards = [...root.querySelectorAll<HTMLElement>('.stk')];
    cards.forEach((el, i) => {
      const r = el.getBoundingClientRect(), next = cards[i + 1]?.getBoundingClientRect();
      const enter = ease(clamp((H - r.top) / (H * 0.85)));              // small far away → full size when it arrives
      const cover = next ? clamp(1 - (next.top - r.top) / r.height) : 0;   // the next card slides over it
      const sc = (0.55 + 0.45 * enter) * (1 - 0.12 * cover);
      el.style.transform = `translateY(${(1 - enter) * 40}px) scale(${sc})`;
      el.style.opacity = String((0.35 + 0.65 * enter) * (1 - 0.5 * cover));
      const img = el.querySelector<HTMLElement>('img');
      if (img) img.style.transform = `scale(${1.25 - 0.25 * enter + 0.1 * cover})`;
    });

    let current = 'home';
    for (const id of this.sections) {
      const s = document.getElementById(id);
      if (s && s.offsetTop <= y + H * 0.4) current = id;
    }
    if (current !== this.active) {
      this.active = current;
      root.querySelectorAll('.links a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + current));
    }
  }

  /** numbers count up the first time they appear */
  private count(el: HTMLElement) {
    if (this.counted.has(el)) return;
    this.counted.add(el);
    const raw = el.dataset['count'] ?? '0', to = parseFloat(raw);
    if (isNaN(to)) return;
    const dec = raw.includes('.') ? raw.split('.')[1].replace(/\D/g, '').length : 0, suffix = raw.replace(/[\d.]/g, '');
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1200), e = 1 - Math.pow(1 - k, 3);
      el.textContent = (to * e).toFixed(dec) + (k === 1 ? suffix : '');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
