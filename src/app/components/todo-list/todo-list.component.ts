import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService } from '../../services/todo.service';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent {
  private todoService = inject(TodoService);

  get filteredTodos() {
    return this.todoService.filteredTodos();
  }

  handleToggle(id: string): void {
    this.todoService.toggleTodo(id);
  }

  handleDelete(id: string): void {
    this.todoService.deleteTodo(id);
  }
}
