import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaBrani } from './lista-brani';

describe('ListaBrani', () => {
  let component: ListaBrani;
  let fixture: ComponentFixture<ListaBrani>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaBrani],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaBrani);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
