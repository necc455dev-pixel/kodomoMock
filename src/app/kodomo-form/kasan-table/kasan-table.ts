import { Component, computed, input } from '@angular/core';
import { FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { KASAN_GROUPS, type KasanGroup } from './kasan-table.config';

/** (4) 加算率 (各種加算の適用状況) */
@Component({
  selector: 'app-kasan-table',
  imports: [ReactiveFormsModule],
  templateUrl: './kasan-table.html',
  styleUrls: ['./kasan-table.css', '../shared/excel-styles.css'],
})
export class KasanTable {
  readonly form = input<FormGroup>();

  /** 表示用静的データ */
  readonly kasanGroups: KasanGroup[] = KASAN_GROUPS;

  /** kasan groups の FormArray */
  readonly groupsArray = computed(() => this.form().get('groups') as FormArray);
}
