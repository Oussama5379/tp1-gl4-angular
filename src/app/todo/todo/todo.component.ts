import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Todo, TodoStatus } from '../model/todo';
import { TodoService } from '../service/todo.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-todo',
    templateUrl: './todo.component.html',
    styleUrls: ['./todo.component.css'],
    providers: [TodoService],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [FormsModule]
})
export class TodoComponent {
  private todoService = inject(TodoService);

  readonly statuses: TodoStatus[] = ['waiting', 'in progress', 'done'];
  todos: Todo[] = [];
  todo = new Todo();

  constructor() {
    this.todos = this.todoService.getTodos();
  }
  addTodo(): void {
    this.todoService.addTodo(this.todo);
    this.todo = new Todo();
  }

  deleteTodo(todo: Todo): void {
    this.todoService.deleteTodo(todo);
  }

  getTodosByStatus(status: TodoStatus): Todo[] {
    return this.todos.filter((todo) => todo.status === status);
  }

  getStatusLabel(status: TodoStatus): string {
    return `${status === 'waiting' ? 'Waiting' : status === 'in progress' ? 'In Progress' : 'Done'} Todos`;
  }
}
