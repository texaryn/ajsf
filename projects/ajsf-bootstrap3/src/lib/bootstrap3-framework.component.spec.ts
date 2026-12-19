import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import {
  JsonSchemaFormModule,
  JsonSchemaFormService,
  WidgetLibraryModule
} from '@ajsf/core';
import { Bootstrap3FrameworkComponent } from './bootstrap3-framework.component';

describe('Bootstrap3FrameworkComponent', () => {
  let component: Bootstrap3FrameworkComponent;
  let fixture: ComponentFixture<Bootstrap3FrameworkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        JsonSchemaFormModule,
        CommonModule,
        WidgetLibraryModule,
      ],
      declarations: [Bootstrap3FrameworkComponent],
      providers: [JsonSchemaFormService]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Bootstrap3FrameworkComponent);
    component = fixture.componentInstance;
    component.layoutNode = { options: {} };
    component.layoutIndex = [];
    component.dataIndex = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('pristine and debug options', () => {
    let jsf: JsonSchemaFormService;
    beforeEach(() => { jsf = TestBed.inject(JsonSchemaFormService); });

    const stubControl = (extra: any = {}) => ({
      status: 'INVALID',
      value: 'A',
      errors: { required: true },
      touched: true,
      dirty: false,
      events: { subscribe: () => ({ unsubscribe: () => undefined }) },
      ...extra,
    });

    const initialize = (control: any, formOptions: any = {}, options: any = {}) => {
      jsf.resetAllValues();
      jsf.setOptions(formOptions);
      vi.spyOn(jsf, 'getFormControl').mockReturnValue(control);
      component.layoutNode = { type: 'text', options: { enableErrorState: true, ...options } };
      component.initializeFramework();
      component.updateHelpBlock(control.status);
    };

    it('reports an error on a touched, unchanged field by default', () => {
      initialize(stubControl());
      expect(component.showState('errors')).toBe(true);
      expect(component.options.helpBlock ?? '').toMatch(/required/i);
    });

    it('hides the error on an unchanged field when pristine.errors is false', () => {
      initialize(stubControl(), { pristine: { errors: false, success: true } });
      expect(component.showState('errors')).toBe(false);
      expect(component.showState('success')).toBe(true);
      expect(component.options.helpBlock ?? '').not.toMatch(/required/i);
    });

    it('reports the error again once the field changes', () => {
      initialize(stubControl({ dirty: true }), { pristine: { errors: false } });
      expect(component.showState('errors')).toBe(true);
      expect(component.options.helpBlock ?? '').toMatch(/required/i);
    });

    it('shows the field value and errors when the item sets debug', () => {
      initialize(stubControl(), {}, { debug: true });
      expect(component.debug).toBe(true);
      expect(JSON.parse(component.debugOutput)).toEqual({
        value: 'A', errors: { required: true },
      });
    });
  });
});
