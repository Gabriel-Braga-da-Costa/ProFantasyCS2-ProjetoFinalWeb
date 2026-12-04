import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaEscalacoes } from './lista-escalacoes';

describe('ListaEscalacoes', () => {
  let component: ListaEscalacoes;
  let fixture: ComponentFixture<ListaEscalacoes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaEscalacoes],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaEscalacoes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
