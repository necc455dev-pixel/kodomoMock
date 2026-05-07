import { Component, computed, input } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { REGION_OPTIONS } from './staff-table.config';

/** (2) 職員 1 人当たりの平均経験年数の算定 */
@Component({
  selector: 'app-staff-table',
  imports: [],
  templateUrl: './staff-table.html',
  styleUrls: ['./staff-table.css', '../shared/excel-styles.css'],
})
export class StaffTable {
  readonly form = input.required<FormGroup>();

  readonly regionOptions = REGION_OPTIONS;

  /** 職員行の FormArray */
  readonly rows = computed(() => this.form().get('rows') as FormArray);
}
