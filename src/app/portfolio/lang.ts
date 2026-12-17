import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, content } from './content';

/** Current language (English / Arabic). Remembers the choice and sets <html lang dir>. */
@Injectable({ providedIn: 'root' })
export class LangService {
  readonly lang = signal<Lang>(this.saved());
  readonly isAr = computed(() => this.lang() === 'ar');
  readonly t = computed(() => content[this.lang()]);

  constructor() {
    effect(() => {
      const l = this.lang();
      document.documentElement.lang = l;
      document.documentElement.dir = content[l].dir;
      try { localStorage.setItem('lang', l); } catch { /* storage may be unavailable */ }
    });
  }

  toggle() {
    this.lang.update((l) => (l === 'en' ? 'ar' : 'en'));
  }

  private saved(): Lang {
    try {
      const v = localStorage.getItem('lang');
      if (v === 'en' || v === 'ar') return v;
    } catch { /* ignore */ }
    return navigator.language?.startsWith('ar') ? 'ar' : 'en';
  }
}
