import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { ContainerComponent } from './container/container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContainerComponent],
  template: `
    <div class="wrapper">
      <app-container></app-container>
    </div>
  `,
})
export class App {}
bootstrapApplication(App);
