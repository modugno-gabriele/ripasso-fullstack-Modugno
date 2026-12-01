import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Selezione } from './selezione';

describe('Selezione', () => {
  let component: Selezione;
  let fixture: ComponentFixture<Selezione>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Selezione],
    }).compileComponents();

    fixture = TestBed.createComponent(Selezione);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
