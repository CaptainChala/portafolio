import { Component, signal } from '@angular/core';
import { Router, Event, NavigationEnd } from '@angular/router';
import { Header } from "./components/header/header";
import { Content } from "./components/content/content";

@Component({
  selector: 'app-root',

  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, Content]
})
export class App {
  protected readonly title = signal('portafolio');
  constructor(private router: Router) {

  }

  ngOnInit() {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        // Preline no se carga en esta página; sin el "?." cada navegación dejaba un error en la consola.
        setTimeout(() => window.HSStaticMethods?.autoInit(), 100);
      }
    });
}
}
