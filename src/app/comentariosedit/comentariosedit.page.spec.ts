import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComentarioseditPage } from './comentariosedit.page';

describe('ComentarioseditPage', () => {
  let component: ComentarioseditPage;
  let fixture: ComponentFixture<ComentarioseditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ComentarioseditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
