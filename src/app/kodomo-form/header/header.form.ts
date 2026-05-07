import { FormBuilder, FormGroup } from '@angular/forms';

/** ヘッダーセクションの FormGroup 構築 factory */
export function createHeaderForm(fb: FormBuilder): FormGroup {
  return fb.group({
    fiscalYear: [''], // 令和●年度
    governorName: [''], // 知事 (○○県知事 など)
    mayorName: [''], // 長 (○○市長 など)
    submitDate: [''], // 令和○年○月○日

    // 施設情報
    municipality: [''],
    facilityName: [''],
    facilityType: [''],
    facilityNumber: fb.array(
      Array.from({ length: 10 }, () => fb.control(''))
    ), // 10桁
    founder: [''],
  });
}

export const FACILITY_NUMBER_DIGITS = 10;
