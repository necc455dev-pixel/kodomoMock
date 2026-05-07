import { Component, computed, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { FormHeader } from './header/header';
import { createHeaderForm } from './header/header.form';

import { BasicRate } from './basic-rate/basic-rate';
import { createBasicRateForm } from './basic-rate/basic-rate.form';

import { StaffTable } from './staff-table/staff-table';
import { createStaffTableForm } from './staff-table/staff-table.form';

import { WageRate } from './wage-rate/wage-rate';
import { createWageRateForm } from './wage-rate/wage-rate.form';

import { KasanTable } from './kasan-table/kasan-table';
import { createKasanTableForm } from './kasan-table/kasan-table.form';

/**
 * 処遇改善等加算 申請書のルートコンポーネント。
 * 各セクションコンポーネントの factory を呼び出してルート FormGroup を組み立て、
 * セクションスライスを子コンポーネントに渡すだけに徹する。
 */
@Component({
  selector: 'app-kodomo-form',
  imports: [
    ReactiveFormsModule,
    FormHeader,
    BasicRate,
    StaffTable,
    WageRate,
    KasanTable,
  ],
  templateUrl: './kodomo-form.html',
  styleUrl: './kodomo-form.css',
})
export class KodomoForm {
  private readonly fb = inject(FormBuilder);

  /** ルート FormGroup: 各セクションを子 FormGroup として保持 */
  readonly form: FormGroup = this.fb.group({
    header: createHeaderForm(this.fb),
    basicRate: createBasicRateForm(this.fb),
    staff: createStaffTableForm(this.fb),
    wageRate: createWageRateForm(this.fb),
    kasan: createKasanTableForm(this.fb),
  });

  // ===== 各セクションの FormGroup を子コンポーネントに渡すための accessor =====
  readonly headerForm = computed(() => this.form.get('header') as FormGroup);
  readonly basicRateForm = computed(() => this.form.get('basicRate') as FormGroup);
  readonly staffForm = computed(() => this.form.get('staff') as FormGroup);
  readonly wageRateForm = computed(() => this.form.get('wageRate') as FormGroup);
  readonly kasanForm = computed(() => this.form.get('kasan') as FormGroup);

  // ===== アクション =====
  onSubmit(): void {
    // POC のため console 出力のみ
    // eslint-disable-next-line no-console
    console.log('form value', this.form.getRawValue());
    alert('入力内容を console に出力しました。');
  }

  onReset(): void {
    this.form.reset();
  }
}
