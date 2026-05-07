import { Component, computed, input } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';

/**
 * 別紙様式１ ヘッダー + 提出日 + 施設情報セクション。
 * 親から FormGroup を受け取り、内部の controls を formControlName で参照する。
 */
@Component({
  selector: 'app-form-header',
  imports: [ReactiveFormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css', '../shared/excel-styles.css'],
})
export class FormHeader {
  /** 親から渡される header セクションの FormGroup */
  readonly form = input.required<FormGroup>();

  /** 施設・事業所番号 (10 桁) の FormArray を取り出す computed */
  readonly facilityNumberArray = computed(
    () => this.form().get('facilityNumber') as FormArray
  );
}
