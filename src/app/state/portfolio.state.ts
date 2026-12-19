import { Injectable, effect, signal } from '@angular/core';
import { Pillar } from '../data/projects.data';

export type PillarFilter = Pillar | 'all';

const HASH_PREFIX = '#proyecto-';

/** Estado compartido: filtro de proyectos y proyecto abierto en el modal (se refleja en la URL para poder compartirlo). */
@Injectable({ providedIn: 'root' })
export class PortfolioState {
  readonly filter = signal<PillarFilter>('all');
  readonly openSlug = signal<string | null>(null);

  constructor() {
    const hash = decodeURIComponent(window.location.hash);
    if (hash.startsWith(HASH_PREFIX)) this.openSlug.set(hash.slice(HASH_PREFIX.length));

    let wroteHash = false;
    effect(() => {
      const slug = this.openSlug();
      const base = window.location.pathname + window.location.search;
      if (slug) {
        window.history.replaceState(null, '', `${base}${HASH_PREFIX}${slug}`);
        wroteHash = true;
      } else if (wroteHash) {
        window.history.replaceState(null, '', base);
        wroteHash = false;
      }
    });
  }
}
