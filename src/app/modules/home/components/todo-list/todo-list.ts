import { Component } from '@angular/core';
import { TodoInputAddItens } from "../todo-input-add-itens/todo-input-add-itens";
import { TodoButtonDeleteAll } from "../todo-button-delete-all/todo-button-delete-all";
import { TaskList } from '../../model/task-list';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  imports: [TodoInputAddItens, TodoButtonDeleteAll, FormsModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
    public taskList: Array<TaskList> = [
     {
      task:"teste", checked:false
     }
      
    ]

    public deleteItensList(evente:number){
      this.taskList.splice(evente, 1)
    }

   public deleteAllList(){
      this.taskList =[];
    }
 
    public setTaskList(event:string){
      this.taskList.push({task:event, checked:false})
    }


}
