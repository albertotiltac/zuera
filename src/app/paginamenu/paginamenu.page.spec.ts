import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginamenuPage } from './paginamenu.page';

describe('PaginamenuPage', () => {
  let component: PaginamenuPage;
  let fixture: ComponentFixture<PaginamenuPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginamenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
