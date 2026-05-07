import { FormBuilder, FormGroup } from '@angular/forms';

/** (1) 加算率（基礎分 加算率（a）） の FormGroup factory */
export function createBasicRateForm(fb: FormBuilder): FormGroup {
  return fb.group({
    /** 基礎分 (％) */
    rate: [null as number | null],
  });
}
