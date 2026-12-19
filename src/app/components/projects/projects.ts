import { Component, computed, inject } from '@angular/core';
import { PILLARS, PROJECTS, Project } from '../../data/projects.data';
import { PillarFilter, PortfolioState } from '../../state/portfolio.state';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly state = inject(PortfolioState);
  protected readonly filters: { id: PillarFilter; label: string }[] = [
    { id: 'all', label: 'Todos' },
    ...PILLARS.map((p) => ({ id: p.id, label: p.label })),
  ];

  protected readonly visible = computed<Project[]>(() => {
    const filter = this.state.filter();
    return filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.pillars.includes(filter));
  });

  protected chipClass(id: PillarFilter): string {
    return this.state.filter() === id
      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
      : 'border-zinc-800 text-zinc-400 hover:border-zinc-600';
  }

  protected open(slug: string) {
    this.state.openSlug.set(slug);
  }

  /** Primer elemento visual del proyecto para la portada de la tarjeta (imagen, o el póster de un video). */
  protected cover(p: Project): { src: string; alt: string } | null {
    const first = p.media?.[0];
    if (!first) return null;
    return { src: first.type === 'video' ? (first.poster ?? '') : first.src, alt: first.alt };
  }
}
