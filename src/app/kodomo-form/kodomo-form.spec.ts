import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KodomoForm } from './kodomo-form';

describe('KodomoForm', () => {
  let component: KodomoForm;
  let fixture: ComponentFixture<KodomoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KodomoForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KodomoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
