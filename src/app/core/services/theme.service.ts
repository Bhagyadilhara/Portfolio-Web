import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    private platformId = inject(PLATFORM_ID);

    // Default to dark mode
    darkMode = signal<boolean>(true);

    constructor() {
        if (isPlatformBrowser(this.platformId)) {
            // Load saved theme from local storage
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                this.darkMode.set(savedTheme === 'dark');
            } else {
                // Check system preference
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                this.darkMode.set(prefersDark);
            }

            // Apply theme class when signal changes
            effect(() => {
                const isDark = this.darkMode();
                if (isDark) {
                    document.body.classList.add('dark-theme');
                    localStorage.setItem('theme', 'dark');
                } else {
                    document.body.classList.remove('dark-theme');
                    localStorage.setItem('theme', 'light');
                }
            });
        }
    }

    toggleTheme() {
        this.darkMode.update(d => !d);
    }
}
