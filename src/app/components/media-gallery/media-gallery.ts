import { Component, computed, input, signal } from '@angular/core';
import { MediaItem } from '../../data/projects.data';

@Component({
  selector: 'app-media-gallery',
  templateUrl: './media-gallery.html',
})
export class MediaGallery {
  readonly items = input.required<MediaItem[]>();
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.items()[this.index()]);
  // Con "reducir movimiento" no se reproduce el video solo: queda con controles.
  protected readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected go(step: number) {
    const total = this.items().length;
    this.index.set((this.index() + step + total) % total);
  }

  protected thumb(item: MediaItem): string {
    return item.type === 'video' ? (item.poster ?? '') : item.src;
  }
}
