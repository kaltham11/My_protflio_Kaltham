import { Component, computed, inject } from '@angular/core';
import { ExhibitionState } from '../exhibition.state';

/** Previous / next room controls, the first-visit hint, and the room chips on mobile. */
@Component({
  selector: 'app-travel-bar',
  template: `
    <!-- hint (first visit, desktop) -->
    @if (!state.interacted() && state.room() > 0 && state.webgl()) {
      <div class="glass fade-in fixed bottom-8 left-1/2 z-20 hidden -translate-x-1/2 gap-5 rounded-full px-5 py-2.5 text-[12.5px] text-muted lg:flex">
        <span><kbd class="kbd">Scroll</kbd> / <kbd class="kbd">→</kbd> next room</span>
        <span><kbd class="kbd">Drag</kbd> look around</span>
        <span><kbd class="kbd">Click</kbd> an exhibit</span>
      </div>
    }

    <!-- previous / next (desktop) -->
    @if (state.room() > 0) {
      <div class="glass fixed right-7 bottom-7 z-20 hidden items-center gap-2 rounded-full p-2 md:flex">
        <button type="button" class="grid h-10 w-10 place-items-center rounded-full border border-charcoal/10 bg-[#fbf9f5] hover:bg-white" (click)="state.prev()" aria-label="Previous room">←</button>
        @if (nextRoom(); as next) {
          <span class="px-3 text-[13px] text-muted">Next · <b class="font-semibold text-charcoal">{{ next.name }}</b></span>
          <button type="button" class="grid h-10 w-10 place-items-center rounded-full bg-charcoal text-ivory hover:bg-black" (click)="state.next()" aria-label="Next room">→</button>
        } @else {
          <span class="px-3 text-[13px] text-muted">End of the exhibition</span>
          <button type="button" class="btn-dark" (click)="state.home()">Back to entrance</button>
        }
      </div>
    }

    <!-- room chips (mobile) -->
    <nav class="fixed inset-x-0 bottom-0 z-20 md:hidden" aria-label="Rooms">
      <div class="glass flex gap-1.5 overflow-x-auto rounded-t-3xl px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
        @for (room of state.rooms; track room.id; let i = $index) {
          <button
            type="button"
            class="shrink-0 rounded-full px-3.5 py-2 text-[13px] font-medium"
            [class]="state.room() === i ? 'bg-charcoal text-ivory' : 'bg-white/70'"
            (click)="state.goTo(i)"
          >
            <span class="opacity-60">{{ room.id }}</span> {{ room.label }}
          </button>
        }
      </div>
    </nav>
  `,
  styles: `
    .kbd {
      font: 600 11px inherit;
      padding: 2px 7px;
      border-radius: 6px;
      border: 1px solid rgb(46 44 42 / 0.18);
      background: #fff;
      color: #2e2c2a;
    }
  `,
})
export class TravelBar {
  protected readonly state = inject(ExhibitionState);
  protected readonly nextRoom = computed(() => this.state.rooms[this.state.room() + 1]);
}
