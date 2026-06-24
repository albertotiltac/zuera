import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginaprogramaPage } from './paginaprograma.page';

describe('PaginaprogramaPage', () => {
  let component: PaginaprogramaPage;
  let fixture: ComponentFixture<PaginaprogramaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginaprogramaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
