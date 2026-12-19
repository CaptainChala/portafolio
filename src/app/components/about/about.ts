import { Component, inject } from '@angular/core';
import { PILLARS, Pillar } from '../../data/projects.data';
import { PortfolioState } from '../../state/portfolio.state';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  private readonly state = inject(PortfolioState);
  readonly pillars = PILLARS;

  /** Filtra los proyectos por pilar y baja a esa sección. */
  showProjects(pillar: Pillar) {
    this.state.filter.set(pillar);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('projects')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}
