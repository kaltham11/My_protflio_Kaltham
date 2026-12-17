import { Component, inject } from '@angular/core';
import { ExhibitionState } from '../exhibition.state';

/** Minimal map: the pavilion, the hall with its rooms, and the terrace. Click a room to travel there. */
@Component({
  selector: 'app-floor-plan',
  template: `
    @if (state.planOpen()) {
      <nav class="glass fade-in fixed bottom-7 left-7 z-20 hidden w-[310px] rounded-3xl p-5 md:block" aria-label="Floor plan">
        <div class="mb-3 flex justify-between text-[11px] font-semibold tracking-[0.2em] uppercase">
          <span class="text-muted">Floor plan</span>
          <span>{{ state.current().id }} {{ state.current().label }}</span>
        </div>
        <div class="relative h-[86px]">
          <svg viewBox="0 0 300 86" class="absolute inset-0 h-full w-full" aria-hidden="true">
            <rect x="4" y="25" width="40" height="36" rx="7" fill="none" stroke="#2E2C2A" stroke-opacity=".3" />
            <path d="M44 43 H60" stroke="#2E2C2A" stroke-opacity=".3" />
            <rect x="60" y="29" width="192" height="28" rx="14" fill="#EDE6DB" stroke="#2E2C2A" stroke-opacity=".3" />
            <path d="M252 43 H262" stroke="#2E2C2A" stroke-opacity=".3" />
            <circle cx="278" cy="43" r="16" fill="none" stroke="#2E2C2A" stroke-opacity=".3" />
          </svg>
          @for (room of state.rooms; track room.id; let i = $index) {
            <button
              type="button"
              class="group absolute -translate-x-1/2 text-center"
              [style.left.%]="(xs[i] / 300) * 100"
              style="top: 31px"
              (click)="state.goTo(i)"
              [attr.aria-label]="'Go to ' + room.label"
              [attr.aria-current]="state.room() === i ? 'location' : null"
            >
              <span
                class="grid h-6 w-6 place-items-center rounded-full border text-[9px] font-semibold transition"
                [class]="state.room() === i ? 'border-charcoal bg-charcoal text-ivory' : 'border-champagne bg-[#fbf9f5] group-hover:bg-beige'"
                >{{ room.id }}</span
              >
              <span
                class="absolute left-1/2 -translate-x-1/2 text-[10px] whitespace-nowrap"
                [class]="(i % 2 ? 'top-8 ' : '-top-5 ') + (state.room() === i ? 'font-semibold text-charcoal' : 'text-muted')"
                >{{ room.label }}</span
              >
            </button>
          }
        </div>
      </nav>
    }
  `,
})
export class FloorPlan {
  protected readonly state = inject(ExhibitionState);
  protected readonly xs = [24, 84, 130, 176, 222, 278];
}
