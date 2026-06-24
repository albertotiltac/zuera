import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetallenotificacionPage } from './detallenotificacion.page';

describe('DetallenotificacionPage', () => {
  let component: DetallenotificacionPage;
  let fixture: ComponentFixture<DetallenotificacionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetallenotificacionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
