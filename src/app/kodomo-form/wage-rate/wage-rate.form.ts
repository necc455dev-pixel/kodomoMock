import { FormBuilder, FormGroup } from '@angular/forms';

/** (3) 加算率 (賃金改善分 加算率(b)) の FormGroup factory */
export function createWageRateForm(fb: FormBuilder): FormGroup {
  return fb.group({
    /** ②賃金改善分 (％) */
    rate: [null as number | null],
  });
}
