import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Showselector } from './showselector/showselector';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Showselector],
  template:`<app-showselector></app-showselector>>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_concepts');
}
