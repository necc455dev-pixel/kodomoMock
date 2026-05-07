import { Component } from '@angular/core';
import { KodomoForm } from './kodomo-form/kodomo-form';

@Component({
  selector: 'app-root',
  imports: [KodomoForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
