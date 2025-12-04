import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Todo } from '../store/todo.state';

interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) {}

  getTodos(): Observable<Todo[]> {
    return this.http.get<ApiTodo[]>(this.apiUrl).pipe(
      map(apiTodos => apiTodos.slice(0, 10).map(todo => ({
        id: todo.id,
        text: todo.title,
        completed: todo.completed
      })))
    );
  }
}