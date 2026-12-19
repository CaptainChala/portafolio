import { Component, ElementRef, HostListener, computed, effect, inject, viewChild } from '@angular/core';
import { PROJECTS } from '../../data/projects.data';
import { PortfolioState } from '../../state/portfolio.state';
import { MediaGallery } from '../media-gallery/media-gallery';

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

@Component({
  selector: 'app-project-modal',
  imports: [MediaGallery],
  templateUrl: './project-modal.html',
})
export class ProjectModal {
  private readonly state = inject(PortfolioState);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private opener: HTMLElement | null = null;

  protected readonly project = computed(() => PROJECTS.find((p) => p.slug === this.state.openSlug()) ?? null);

  constructor() {
    effect(() => {
      const open = this.project() !== null;
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        this.opener = document.activeElement as HTMLElement | null;
        setTimeout(() => this.panel()?.nativeElement.focus(), 0); // después de que Angular dibuje el modal
      } else {
        this.opener?.focus();
        this.opener = null;
      }
    });
  }

  protected close() {
    this.state.openSlug.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscape() {
    if (this.project()) this.close();
  }

  /** Mantiene el foco dentro del modal mientras está abierto. */
  protected trapFocus(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;
    const panel = this.panel()?.nativeElement;
    if (!panel) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
