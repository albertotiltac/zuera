import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginalinksPage } from './paginalinks.page';

describe('PaginalinksPage', () => {
  let component: PaginalinksPage;
  let fixture: ComponentFixture<PaginalinksPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginalinksPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
