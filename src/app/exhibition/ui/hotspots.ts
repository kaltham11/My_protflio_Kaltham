import { Component, inject } from '@angular/core';
import { ExhibitionState } from '../exhibition.state';

/**
 * Glowing points drawn over the exhibits of the current room.
 * Their screen position is updated every frame by the 3D scene (see gallery-scene.ts).
 */
@Component({
  selector: 'app-hotspots',
  template: `
    @if (state.webgl() && state.room() > 0) {
      @for (ex of state.roomExhibits(); track ex.id) {
        <button
          type="button"
          class="group fixed top-0 left-0 z-10 opacity-0 transition-opacity duration-300"
          [attr.data-hotspot]="ex.id"
          [attr.aria-label]="'Open ' + ex.label"
          (click)="open(ex.selection, ex.room)"
        >
          <span class="flex -translate-x-2 -translate-y-1/2 items-center gap-2">
            <span class="relative grid h-4 w-4 place-items-center">
              <span class="absolute inset-0 animate-ping rounded-full bg-white/70"></span>
              <span class="h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_0_5px_rgba(255,255,255,0.45)]"></span>
            </span>
            <span
              class="glass rounded-xl px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition"
              [class]="isActive(ex.selection) ? '!bg-charcoal !text-ivory' : 'group-hover:bg-white'"
              >{{ ex.label }}</span
            >
          </span>
        </button>
      }
    }
  `,
})
export class Hotspots {
  protected readonly state = inject(ExhibitionState);

  protected open(selection: Parameters<ExhibitionState['select']>[0], room: number): void {
    if (selection) this.state.select(selection, room);
    else this.state.goTo(room);
  }

  protected isActive(selection: Parameters<ExhibitionState['select']>[0]): boolean {
    const s = this.state.selection();
    return !!s && !!selection && s.kind === selection.kind && s.index === selection.index;
  }
}
