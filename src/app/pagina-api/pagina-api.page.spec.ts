import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginaApiPage } from './pagina-api.page';

describe('PaginaApiPage', () => {
  let component: PaginaApiPage;
  let fixture: ComponentFixture<PaginaApiPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginaApiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
