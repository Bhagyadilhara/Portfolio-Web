import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { ThemeService } from '../../core/services/theme.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        MatToolbarModule,
        MatButtonModule,
        MatIconModule,
        MatSidenavModule,
        MatListModule
    ],
    template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #drawer class="sidenav" fixedInViewport
          [attr.role]="(isHandset$ | async) ? 'dialog' : 'navigation'"
          [mode]="(isHandset$ | async) ? 'over' : 'side'"
          [opened]="false">
        <mat-toolbar>Menu</mat-toolbar>
        <mat-nav-list>
          <a mat-list-item (click)="drawer.close()" href="#hero">Home</a>
          <a mat-list-item (click)="drawer.close()" href="#about">About</a>
          <a mat-list-item (click)="drawer.close()" href="#skills">Skills</a>
          <a mat-list-item (click)="drawer.close()" href="#experience">Experience</a>
          <a mat-list-item (click)="drawer.close()" href="#projects">Projects</a>
          <a mat-list-item (click)="drawer.close()" href="#contact">Contact</a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary" class="sticky-header">
          <button type="button" aria-label="Toggle sidenav" mat-icon-button (click)="drawer.toggle()" *ngIf="isHandset$ | async">
            <mat-icon aria-label="Side nav toggle icon">menu</mat-icon>
          </button>
          <span>Bhagya Dilhara</span>
          <span class="spacer"></span>
          <div class="desktop-nav" *ngIf="!(isHandset$ | async)">
            <a mat-button href="#hero">Home</a>
            <a mat-button href="#about">About</a>
            <a mat-button href="#skills">Skills</a>
            <a mat-button href="#experience">Experience</a>
            <a mat-button href="#projects">Projects</a>
            <a mat-button href="#contact">Contact</a>
          </div>
          <button mat-icon-button (click)="toggleTheme()" aria-label="Toggle theme">
             <mat-icon>{{ themeService.darkMode() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
        </mat-toolbar>
        <!-- Content projected from Main Layout -->
        <ng-content></ng-content>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
    styles: [`
    .sidenav-container {
      height: 100vh;
    }
    .sidenav {
      width: 250px;
    }
    .sticky-header {
      position: sticky;
      top: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .desktop-nav {
      display: flex;
      gap: 4px;
    }
    .desktop-nav a {
      margin-left: 0;
      padding: 8px 12px;
      font-size: 0.95rem;
    }
    mat-toolbar {
      min-height: 56px;
      height: auto;
    }
    mat-toolbar span {
      font-weight: 600;
      letter-spacing: 0.5px;
    }
    button[mat-icon-button] {
      width: 44px;
      height: 44px;
      line-height: 44px;
    }
    @media (max-width: 768px) {
      .desktop-nav {
        gap: 2px;
      }
      .desktop-nav a {
        padding: 6px 10px;
        font-size: 0.9rem;
      }
      mat-toolbar span {
        font-size: 1rem;
      }
    }
    @media (max-width: 480px) {
      .sidenav {
        width: 200px;
      }
      mat-toolbar {
        min-height: 48px;
      }
      mat-toolbar span {
        font-size: 0.95rem;
      }
    }
  `]
})
export class NavbarComponent {
    themeService = inject(ThemeService);
    private breakpointObserver = inject(BreakpointObserver);

    isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
        .pipe(
            map(result => result.matches),
            shareReplay()
        );

    toggleTheme() {
        this.themeService.toggleTheme();
    }
}
