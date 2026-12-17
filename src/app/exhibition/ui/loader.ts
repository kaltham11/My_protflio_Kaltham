import { Component, inject } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { ExhibitionState } from '../exhibition.state';

/** Loading screen shown while the 3D world and the project images are prepared. */
@Component({
  selector: 'app-loader',
  template: `
    @if (!state.ready()) {
      <div class="fixed inset-0 z-50 grid place-items-center bg-ivory" role="status" aria-live="polite">
        <div class="w-72 text-center">
          <p class="eyebrow">A digital exhibition by</p>
          <p class="mt-3 text-5xl font-semibold tracking-tight">{{ name }}</p>
          <div class="mt-8 h-px w-full overflow-hidden bg-charcoal/10">
            <div class="h-full origin-left bg-charcoal transition-transform duration-300" [style.transform]="'scaleX(' + state.progress() + ')'"></div>
          </div>
          <p class="mt-3 text-xs tracking-widest text-muted uppercase">Preparing the gallery · {{ percent() }}%</p>
        </div>
      </div>
    }
  `,
})
export class Loader {
  protected readonly state = inject(ExhibitionState);
  protected readonly name = profile.name;
  protected percent(): number {
    return Math.round(this.state.progress() * 100);
  }
}
