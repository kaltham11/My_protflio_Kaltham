import { Component, computed, inject } from '@angular/core';
import { experience, orderedProjects, profile, projectGroups, projects, technologies } from '../../data/portfolio.data';
import { ExhibitionState } from '../exhibition.state';

/**
 * The information card for the current room (right side on desktop, bottom sheet on mobile).
 * It contains all the portfolio content as real HTML, so it also works without 3D.
 */
@Component({
  selector: 'app-room-panel',
  template: `
    @if (state.room() > 0) {
      <aside
        class="glass fade-in fixed inset-x-3 bottom-[72px] z-20 max-h-[46svh] overflow-y-auto rounded-3xl p-5 md:inset-x-auto md:top-28 md:right-7 md:bottom-auto md:max-h-[calc(100svh-230px)] md:w-[390px] md:p-6"
        [attr.aria-label]="state.current().label"
      >
        @switch (state.current().key) {
          <!-- ===================== ABOUT ===================== -->
          @case ('about') {
            <p class="eyebrow">Room 02 · About me</p>
            <div class="mt-4 flex items-center gap-4">
              <img [src]="profile.avatar" [alt]="profile.name" class="h-16 w-16 rounded-2xl object-cover" />
              <div>
                <h2 class="text-3xl leading-none font-semibold tracking-tight">{{ profile.name }}</h2>
                <p class="mt-1 text-sm text-muted">{{ profile.role }} · {{ profile.location }}</p>
              </div>
            </div>
            <p class="mt-4 inline-flex items-center gap-2 rounded-full bg-sage/25 px-3 py-1 text-xs font-medium">
              <span class="h-2 w-2 rounded-full bg-sage"></span> Open to new opportunities
            </p>
            @for (p of profile.about; track $index) {
              <p class="mt-3 text-[14.5px] leading-relaxed text-muted">{{ p }}</p>
            }
            <dl class="mt-5 grid grid-cols-3 gap-2 border-t border-charcoal/10 pt-4 text-center">
              <div><dd class="text-2xl font-semibold">{{ projects.length }}+</dd><dt class="text-[11px] text-muted">Projects</dt></div>
              <div><dd class="text-2xl font-semibold">{{ liveCount }}</dd><dt class="text-[11px] text-muted">Live demos</dt></div>
              <div><dd class="text-2xl font-semibold">{{ profile.apisIntegrated }}+</dd><dt class="text-[11px] text-muted">APIs used</dt></div>
            </dl>
            <div class="mt-5 flex flex-wrap gap-2">
              <button type="button" class="btn-dark" (click)="state.next()">See my skills →</button>
              @if (profile.cv) {
                <a class="btn-line" [href]="profile.cv" download>Download CV</a>
              }
            </div>
          }

          <!-- ===================== SKILLS ===================== -->
          @case ('skills') {
            <p class="eyebrow">Room 03 · Hall of Forms</p>
            @if (selectedTech(); as tech) {
              <h2 class="mt-3 text-4xl font-semibold tracking-tight">{{ tech.name }}</h2>
              <p class="mt-1 text-sm text-muted">{{ tech.group }}</p>
              <p class="mt-4 text-[14.5px] leading-relaxed">{{ tech.note }}</p>
              @if (projectsUsing(tech.name).length) {
                <p class="mt-5 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">Used in</p>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  @for (p of projectsUsing(tech.name); track p.repo) {
                    <span class="chip">{{ short(p.title) }}</span>
                  }
                </div>
              }
              <button type="button" class="btn-line mt-5" (click)="state.clearSelection()">← All skills</button>
            } @else {
              <h2 class="mt-3 text-3xl font-semibold tracking-tight">Technologies I work with</h2>
              <p class="mt-2 text-sm text-muted">Each sculpture in this hall is a technology — click one to learn more.</p>
              @for (group of techGroups; track group) {
                <p class="mt-5 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">{{ group }}</p>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  @for (t of techsIn(group); track t.name) {
                    <button type="button" class="rounded-full border border-charcoal/10 bg-white/70 px-3 py-1.5 text-sm hover:bg-white" (click)="state.select({ kind: 'tech', index: indexOfTech(t.name) })">
                      {{ t.name }}
                    </button>
                  }
                </div>
              }
            }
          }

          <!-- ===================== PROJECTS ===================== -->
          @case ('projects') {
            @if (selectedProject(); as p) {
              <p class="eyebrow">Room 04 · Projects · {{ projectIndex() + 1 }} / {{ orderedProjects.length }}</p>
              <span class="chip mt-3 inline-block capitalize">{{ p.category }}</span>
              <h2 class="mt-2 text-[34px] leading-[1.02] font-semibold tracking-tight">{{ p.title }}</h2>
              <p class="mt-3 text-[14.5px] leading-relaxed text-muted">{{ p.description }}</p>
              <div class="mt-4 flex flex-wrap gap-1.5">
                @for (tag of p.tags; track tag) {
                  <span class="chip">{{ tag }}</span>
                }
              </div>
              <div class="mt-5 flex flex-wrap gap-2">
                @if (p.live) {
                  <a class="btn-dark" [href]="p.live" target="_blank" rel="noopener">Live demo ↗</a>
                }
                <a class="btn-line" [href]="p.repo" target="_blank" rel="noopener">View code</a>
              </div>
              <div class="mt-5 flex justify-between border-t border-charcoal/10 pt-4">
                <button type="button" class="btn-line !px-3" (click)="stepProject(-1)" [disabled]="projectIndex() === 0">← Previous</button>
                <button type="button" class="btn-line !px-3" (click)="state.clearSelection()">All</button>
                <button type="button" class="btn-dark !px-3" (click)="stepProject(1)" [disabled]="projectIndex() === orderedProjects.length - 1">Next →</button>
              </div>
            } @else {
              <p class="eyebrow">Room 04 · The Exhibition</p>
              <h2 class="mt-3 text-3xl font-semibold tracking-tight">Selected projects</h2>
              <p class="mt-2 text-sm text-muted">Every frame on these walls is a real project. Click one to walk up to it.</p>
              @for (group of groups; track group.category) {
                <p class="mt-5 flex justify-between text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
                  {{ group.title }} <span>{{ group.items.length }}</span>
                </p>
                <ul class="mt-2 divide-y divide-charcoal/10">
                  @for (p of group.items; track p.repo) {
                    <li>
                      <button type="button" class="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:text-black" (click)="state.select({ kind: 'project', index: orderedProjects.indexOf(p) })">
                        <span class="text-[15px] font-medium">{{ short(p.title) }}</span>
                        <span class="text-muted">→</span>
                      </button>
                    </li>
                  }
                </ul>
              }
            }
          }

          <!-- ===================== EXPERIENCE ===================== -->
          @case ('experience') {
            <p class="eyebrow">Room 05 · The Timeline</p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight">My journey</h2>
            <ol class="mt-5 space-y-1 border-l border-charcoal/15 pl-5">
              @for (e of experience; track e.title; let i = $index) {
                <li>
                  <button
                    type="button"
                    class="relative w-full rounded-2xl p-3 text-left transition"
                    [class]="selectedExperience() === i ? 'bg-white shadow-sm' : 'hover:bg-white/60'"
                    (click)="state.select({ kind: 'experience', index: i })"
                  >
                    <span class="absolute top-5 -left-[27px] h-3 w-3 rounded-full border-2 border-ivory" [class]="selectedExperience() === i ? 'bg-charcoal' : 'bg-champagne'"></span>
                    <span class="eyebrow">{{ e.period }}</span>
                    <span class="mt-1 block text-[17px] font-semibold">{{ e.title }}</span>
                    <span class="block text-xs text-muted">{{ e.place }}</span>
                    <span class="mt-2 block text-[13.5px] leading-relaxed text-muted">{{ e.description }}</span>
                  </button>
                </li>
              }
            </ol>
          }

          <!-- ===================== CONTACT ===================== -->
          @case ('contact') {
            <p class="eyebrow">Room 06 · The Terrace</p>
            <h2 class="mt-3 text-4xl leading-none font-semibold tracking-tight">Let's work together</h2>
            <p class="mt-3 text-[14.5px] leading-relaxed text-muted">
              Thank you for visiting my exhibition. I'm open to frontend and full-stack opportunities — I'd love to hear from you.
            </p>
            <div class="mt-5 grid gap-2">
              @for (l of links; track l.label; let i = $index) {
                <a
                  [href]="l.href"
                  target="_blank"
                  rel="noopener"
                  class="flex items-center justify-between rounded-2xl border px-4 py-3 transition"
                  [class]="selectedContact() === i ? 'border-charcoal bg-charcoal text-ivory' : 'border-charcoal/10 bg-white/70 hover:bg-white'"
                >
                  <span>
                    <span class="block text-[15px] font-semibold">{{ l.label }}</span>
                    <span class="block text-xs opacity-70">{{ l.text }}</span>
                  </span>
                  <span>↗</span>
                </a>
              }
            </div>
            <button type="button" class="btn-line mt-5" (click)="state.home()">⌂ Back to the entrance</button>
          }
        }
      </aside>
    }
  `,
})
export class RoomPanel {
  protected readonly state = inject(ExhibitionState);
  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly orderedProjects = orderedProjects;
  protected readonly groups = projectGroups;
  protected readonly experience = experience;
  protected readonly liveCount = projects.filter((p) => p.live).length;
  protected readonly techGroups = ['Frontend', 'Backend', 'Tools'] as const;

  /** Same order as the pedestals on the terrace (see build-world.ts). */
  protected readonly links = [
    { label: 'GitHub', text: profile.github.replace('https://', ''), href: profile.github, show: true },
    { label: 'LinkedIn', text: profile.linkedin.replace('https://', ''), href: profile.linkedin, show: !!profile.linkedin },
    { label: 'Email', text: profile.email, href: 'mailto:' + profile.email, show: !!profile.email },
  ].filter((l) => l.show);

  private pick(kind: string): number {
    const s = this.state.selection();
    return s && s.kind === kind ? s.index : -1;
  }

  protected readonly selectedTech = computed(() => technologies[this.pick('tech')]);
  protected readonly projectIndex = computed(() => this.pick('project'));
  protected readonly selectedProject = computed(() => orderedProjects[this.projectIndex()]);
  protected readonly selectedExperience = computed(() => this.pick('experience'));
  protected readonly selectedContact = computed(() => this.pick('contact'));

  protected techsIn(group: string) {
    return technologies.filter((t) => t.group === group);
  }

  protected indexOfTech(name: string): number {
    return technologies.findIndex((t) => t.name === name);
  }

  protected projectsUsing(name: string) {
    const n = name.toLowerCase().replace('rest apis', 'api');
    return projects.filter((p) => p.tags.some((t) => t.toLowerCase().includes(n)) || (n === 'html' && p.tags.includes('HTML')));
  }

  protected short(title: string): string {
    return title.split(' – ')[0];
  }

  protected stepProject(step: number): void {
    const i = Math.min(Math.max(this.projectIndex() + step, 0), orderedProjects.length - 1);
    this.state.select({ kind: 'project', index: i });
  }
}
