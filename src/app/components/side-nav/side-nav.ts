import { Component, OnDestroy, afterNextRender, signal } from '@angular/core';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.html',
})
export class SideNav implements OnDestroy {
  readonly items = [
    { id: 'about', label: 'Sobre mí' },
    { id: 'projects', label: 'Proyectos' },
    { id: 'experience', label: 'Experiencia' },
    { id: 'recommendations', label: 'Recomendaciones' },
    { id: 'education', label: 'Educación' },
    { id: 'skills', label: 'Skills' },
  ];
  readonly active = signal('about');
  private observer?: IntersectionObserver;

  constructor() {
    // Marca como activa la sección que cruza la franja central de la pantalla.
    afterNextRender(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) if (entry.isIntersecting) this.active.set(entry.target.id);
        },
        { rootMargin: '-35% 0px -55% 0px' },
      );
      for (const item of this.items) {
        const el = document.getElementById(item.id);
        if (el) this.observer.observe(el);
      }
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
