import { FormBuilder, FormGroup } from '@angular/forms';
import { KASAN_GROUPS } from './kasan-table.config';

/** (4) 各種加算 セクションの FormGroup factory */
export function createKasanTableForm(fb: FormBuilder): FormGroup {
  return fb.group({
    /** 施設区分グループ毎の items 配列 */
    groups: fb.array(
      KASAN_GROUPS.map((group) =>
        fb.group({
          items: fb.array(
            group.items.map(() =>
              fb.group({
                a: [null as number | null], // 加算率(a)
                b: [null as number | null], // 加算率(b)
                c: [null as number | null], // 加算率(c)
              })
            )
          ),
        })
      )
    ),
  });
}
