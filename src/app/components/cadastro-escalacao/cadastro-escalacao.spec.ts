import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroEscalacao } from './cadastro-escalacao';

describe('CadastroEscalacao', () => {
  let component: CadastroEscalacao;
  let fixture: ComponentFixture<CadastroEscalacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroEscalacao],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastroEscalacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
