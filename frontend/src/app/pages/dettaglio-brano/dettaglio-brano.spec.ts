import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DettaglioBrano } from './dettaglio-brano';

describe('DettaglioBrano', () => {
  let component: DettaglioBrano;
  let fixture: ComponentFixture<DettaglioBrano>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettaglioBrano],
    }).compileComponents();

    fixture = TestBed.createComponent(DettaglioBrano);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
