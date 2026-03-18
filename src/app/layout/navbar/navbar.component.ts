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
    }
    .spacer {
      flex: 1 1 auto;
    }
    .desktop-nav a {
      margin-left: 8px;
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
