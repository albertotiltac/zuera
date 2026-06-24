import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleprogramaPage } from './detalleprograma.page';

describe('DetalleprogramaPage', () => {
  let component: DetalleprogramaPage;
  let fixture: ComponentFixture<DetalleprogramaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleprogramaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
