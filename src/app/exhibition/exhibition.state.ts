import { Injectable, computed, signal } from '@angular/core';
import { ExhibitInfo, ROOMS, Selection } from './rooms';

/**
 * Shared state of the exhibition: which room the visitor is in, what they selected,
 * and loading status. The 3D scene and all the UI panels read from here.
 */
@Injectable({ providedIn: 'root' })
export class ExhibitionState {
  readonly rooms = ROOMS;
  readonly room = signal(0);
  readonly selection = signal<Selection | null>(null);
  readonly current = computed(() => ROOMS[this.room()]);

  /** Loading progress 0..1 and whether the 3D world is ready. */
  readonly progress = signal(0);
  readonly ready = signal(false);
  /** False when the device cannot show WebGL – the panels still work on their own. */
  readonly webgl = signal(true);

  /** Clickable exhibits, registered by the 3D scene once it is built. */
  readonly exhibits = signal<ExhibitInfo[]>([]);
  readonly roomExhibits = computed(() => this.exhibits().filter((e) => e.room === this.room()));

  /** Hides the first-visit hints after the visitor has moved once. */
  readonly interacted = signal(false);
  readonly planOpen = signal(true);

  goTo(index: number): void {
    const i = Math.min(Math.max(index, 0), ROOMS.length - 1);
    this.selection.set(null);
    this.room.set(i);
    this.interacted.set(true);
  }

  next(): void {
    this.goTo(this.room() + 1);
  }

  prev(): void {
    this.goTo(this.room() - 1);
  }

  home(): void {
    this.goTo(0);
  }

  select(selection: Selection | null, room?: number): void {
    if (room !== undefined && room !== this.room()) this.room.set(room);
    this.selection.set(selection);
    this.interacted.set(true);
  }

  clearSelection(): void {
    this.selection.set(null);
  }
}
