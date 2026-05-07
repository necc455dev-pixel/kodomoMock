import { FormBuilder, FormGroup } from '@angular/forms';
import { STAFF_ROW_COUNT } from './staff-table.config';

/** (2) 職員一覧 セクションの FormGroup factory */
export function createStaffTableForm(fb: FormBuilder): FormGroup {
  return fb.group({
    // メタ情報
    capacity: [null as number | null], // 定員
    region: [''], // 地域区分
    openingDate: [''], // 開設年月日

    // 職員行
    rows: fb.array(
      Array.from({ length: STAFF_ROW_COUNT }, () =>
        fb.group({
          name: [''],
          jobType: [''],
          currentYears: [null as number | null], // ア 年
          currentMonths: [null as number | null], // ア 月
          otherYears: [null as number | null], // イ 年
          otherMonths: [null as number | null], // イ 月
          qualificationDate: [''], // 資格取得 年月日
        })
      )
    ),
  });
}
