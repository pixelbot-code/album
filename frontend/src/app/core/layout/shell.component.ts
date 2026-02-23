import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <header class="masthead">
        <div class="brand">
          <span class="logo">⚽</span>
          <div>
            <strong>EL RETO MUNDIAL</strong>
            <p>Fantasy + Predicción híbrida</p>
          </div>
        </div>
        <nav>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
          <a routerLink="/predicciones" routerLinkActive="active">Predicciones</a>
          <a routerLink="/fantasy" routerLinkActive="active">Fantasy</a>
          <a routerLink="/ligas" routerLinkActive="active">Ligas</a>
          <a routerLink="/marketplace" routerLinkActive="active">Marketplace</a>
          <a routerLink="/corporativo" routerLinkActive="active">Corporate</a>
        </nav>
      </header>

      <main>
        <router-outlet />
      </main>

      <footer>
        <p>
          Plataforma independiente. No afiliada a FIFA ni federaciones. Los nombres se usan como datos públicos.
        </p>
      </footer>
    </div>
  `,
  styles: [
    `
    :host {
      display: block;
      min-height: 100vh;
    }
    .shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      padding: clamp(1.5rem, 4vw, 3rem);
      gap: 1.5rem;
    }
    .masthead {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .logo {
      width: 3rem;
      height: 3rem;
      border-radius: 1rem;
      background: linear-gradient(135deg, #6b5bff, #e62d8a);
      display: grid;
      place-items: center;
      font-size: 1.5rem;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    nav a {
      text-decoration: none;
      color: #cfd5ff;
      padding: 0.4rem 0.9rem;
      border-radius: 999px;
      border: 1px solid transparent;
    }
    nav a.active {
      border-color: rgba(255, 255, 255, 0.4);
      color: #fff;
    }
    main {
      flex: 1;
    }
    footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 1rem;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.6);
    }
    `,
  ],
})
export class ShellComponent {}
