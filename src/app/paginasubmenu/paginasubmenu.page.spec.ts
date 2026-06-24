import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginasubmenuPage } from './paginasubmenu.page';

describe('PaginasubmenuPage', () => {
  let component: PaginasubmenuPage;
  let fixture: ComponentFixture<PaginasubmenuPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginasubmenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
