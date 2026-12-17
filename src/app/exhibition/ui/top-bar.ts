import { Component, inject } from '@angular/core';
import { profile } from '../../data/portfolio.data';
import { ExhibitionState } from '../exhibition.state';

@Component({
  selector: 'app-top-bar',
  template: `
    <header class="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-4 md:p-7">
      <button type="button" class="pointer-events-auto text-2xl font-semibold tracking-tight md:text-[28px]" (click)="state.home()" aria-label="Back to the entrance">
        {{ name }}<span class="text-champagne">.</span>
      </button>

      <div class="glass pointer-events-auto flex items-center gap-2 rounded-full py-1.5 pr-1.5 pl-4 text-[13px]">
        <span class="hidden text-muted sm:inline">You are in</span>
        <b class="font-semibold">{{ state.current().id }} · {{ state.current().name }}</b>
        <button type="button" class="btn-line hidden !py-2 sm:inline-flex" (click)="state.home()">⌂ Entrance</button>
        <button type="button" class="btn-dark hidden !py-2 md:inline-flex" (click)="state.planOpen.set(!state.planOpen())" [attr.aria-expanded]="state.planOpen()">
          Floor plan
        </button>
      </div>
    </header>
  `,
})
export class TopBar {
  protected readonly state = inject(ExhibitionState);
  protected readonly name = profile.name;
}
