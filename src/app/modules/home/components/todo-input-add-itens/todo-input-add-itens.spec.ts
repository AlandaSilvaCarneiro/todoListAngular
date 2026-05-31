import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoInputAddItens } from './todo-input-add-itens';
import { FormsModule } from '@angular/forms';

describe('TodoInputAddItens', () => {
  let component: TodoInputAddItens;
  let fixture: ComponentFixture<TodoInputAddItens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoInputAddItens, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoInputAddItens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
