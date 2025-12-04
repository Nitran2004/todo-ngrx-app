import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { loadTodos, addTodo, toggleTodo, deleteTodo } from '../../store/todo.actions';
import { selectAllTodos, selectTodoCount, selectLoading } from '../../store/todo.selectors';
import { Todo } from '../../store/todo.state';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos$: Observable<Todo[]>;
  todoCount$: Observable<number>;
  loading$: Observable<boolean>;
  newTodoText: string = '';

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectAllTodos);
    this.todoCount$ = this.store.select(selectTodoCount);
    this.loading$ = this.store.select(selectLoading);
  }

  ngOnInit() {
    this.store.dispatch(loadTodos());
  }

  addTodo() {
    if (this.newTodoText.trim()) {
      this.store.dispatch(addTodo({ text: this.newTodoText }));
      this.newTodoText = '';
    }
  }

  toggleTodo(id: number) {
    this.store.dispatch(toggleTodo({ id }));
  }

  deleteTodo(id: number) {
    this.store.dispatch(deleteTodo({ id }));
  }
}