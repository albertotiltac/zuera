import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginanotificacionesPage } from './paginanotificaciones.page';

describe('PaginanotificacionesPage', () => {
  let component: PaginanotificacionesPage;
  let fixture: ComponentFixture<PaginanotificacionesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginanotificacionesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
