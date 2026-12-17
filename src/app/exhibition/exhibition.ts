import { Component } from '@angular/core';
import { GalleryScene } from './scene/gallery-scene';
import { Loader } from './ui/loader';
import { TopBar } from './ui/top-bar';
import { Entrance } from './ui/entrance';
import { FloorPlan } from './ui/floor-plan';
import { RoomPanel } from './ui/room-panel';
import { Hotspots } from './ui/hotspots';
import { TravelBar } from './ui/travel-bar';

/** The whole portfolio: one 3D exhibition with HTML interface layers on top. */
@Component({
  selector: 'app-exhibition',
  imports: [GalleryScene, Loader, TopBar, Entrance, FloorPlan, RoomPanel, Hotspots, TravelBar],
  template: `
    <app-gallery-scene />
    <app-hotspots />
    <app-top-bar />
    <app-entrance />
    <app-room-panel />
    <app-floor-plan />
    <app-travel-bar />
    <app-loader />
  `,
})
export class Exhibition {}
