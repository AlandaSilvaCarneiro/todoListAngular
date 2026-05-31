import { Component } from '@angular/core';
import { Header } from "../../components/header/header";
import { TodoButtonDeleteAll } from "../../components/todo-button-delete-all/todo-button-delete-all";
import { TodoList } from "../../components/todo-list/todo-list";
import { TodoInputAddItens } from "../../components/todo-input-add-itens/todo-input-add-itens";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [Header, TodoButtonDeleteAll, TodoList, TodoInputAddItens],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
