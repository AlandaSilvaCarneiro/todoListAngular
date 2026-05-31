import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-todo-input-add-itens',
  imports: [FormsModule],
  templateUrl: './todo-input-add-itens.html',
  styleUrl: './todo-input-add-itens.scss',
})
export class TodoInputAddItens {

  @Output() public emitItemTaskList = new EventEmitter<string>();

  public addItemTaskList: string =""

  public submitItemTaskList(){
    this.addItemTaskList = this.addItemTaskList.trim();

    if(this.addItemTaskList){
      this.emitItemTaskList.emit(this.addItemTaskList)
      this.addItemTaskList=""
    }
  }

}
