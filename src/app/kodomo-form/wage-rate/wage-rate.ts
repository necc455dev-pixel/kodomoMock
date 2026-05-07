import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/** (3) 加算率 (賃金改善分 加算率(b)) */
@Component({
  selector: 'app-wage-rate',
  imports: [ReactiveFormsModule],
  templateUrl: './wage-rate.html',
  styleUrls: ['./wage-rate.css', '../shared/excel-styles.css'],
})
export class WageRate {
  readonly form = input.required<FormGroup>();
}
