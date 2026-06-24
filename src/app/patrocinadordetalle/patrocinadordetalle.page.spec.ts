import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatrocinadordetallePage } from './patrocinadordetalle.page';

describe('PatrocinadordetallePage', () => {
  let component: PatrocinadordetallePage;
  let fixture: ComponentFixture<PatrocinadordetallePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PatrocinadordetallePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
