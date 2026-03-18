import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { SkillsComponent } from '../skills/skills.component';
import { ExperienceComponent } from '../experience/experience.component';
import { ProjectsComponent } from '../projects/projects.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
   selector: 'app-home',
   standalone: true,
   imports: [
      CommonModule,
      HeroComponent,
      AboutComponent,
      SkillsComponent,
      ExperienceComponent,
      ProjectsComponent,
      ContactComponent
   ],
   template: `
    <div id="hero" class="section">
       <app-hero></app-hero>
    </div>
    <div id="about" class="section">
       <app-about></app-about>
    </div>
    <div id="skills" class="section">
       <app-skills></app-skills>
    </div>
    <div id="experience" class="section">
       <app-experience></app-experience>
    </div>
    <div id="projects" class="section">
       <app-projects></app-projects>
    </div>
    <div id="contact" class="section">
       <app-contact></app-contact>
    </div>
  `,
   styles: [`
    .section {
      min-height: auto; /* Hero manages its own height */
    }
    #about, #skills, #experience, #projects, #contact {
      padding: 60px 0;
      min-height: 80vh;
    }
  `]
})
export class HomeComponent { }
