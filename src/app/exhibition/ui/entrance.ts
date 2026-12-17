import { Component, inject } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { ExhibitionState } from '../exhibition.state';

/** Room 01 – the title over the pavilion and the "Enter" button. */
@Component({
  selector: 'app-entrance',
  template: `
    @if (state.room() === 0) {
      <section class="pointer-events-none fixed inset-0 z-10 flex flex-col items-center px-5 text-center" aria-labelledby="entrance-title">
        <div class="fade-in mt-[16vh] md:mt-[13vh]">
          <p class="text-[11px] font-medium tracking-[0.42em] text-[#5c554e] uppercase md:text-xs">A digital exhibition by</p>
          <h1 id="entrance-title" class="mt-3 text-[22vw] leading-[0.9] font-semibold tracking-[-0.04em] md:text-[136px]" style="text-shadow: 0 2px 30px rgba(255, 250, 240, 0.65)">
            {{ profile.name }}
          </h1>
          <p class="mt-3 text-sm font-medium tracking-[0.3em] uppercase md:text-[15px]">{{ profile.role }}</p>
        </div>

        <button
          type="button"
          class="glass pointer-events-auto mt-auto mb-28 flex items-center gap-4 rounded-full py-2 pr-2 pl-6 text-sm font-medium transition hover:bg-white md:mb-24"
          (click)="state.goTo(1)"
        >
          Enter the exhibition
          <span class="grid h-11 w-11 place-items-center rounded-full bg-charcoal text-ivory">→</span>
        </button>
      </section>
    }
  `,
})
export class Entrance {
  protected readonly state = inject(ExhibitionState);
  protected readonly profile = profile;
}
