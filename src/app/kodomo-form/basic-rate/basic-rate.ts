import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/** (1) 加算率 (基礎分 加算率(a)) */
@Component({
  selector: 'app-basic-rate',
  imports: [ReactiveFormsModule],
  templateUrl: './basic-rate.html',
  styleUrls: ['./basic-rate.css', '../shared/excel-styles.css'],
})
export class BasicRate {
  readonly form = input.required<FormGroup>();
}
