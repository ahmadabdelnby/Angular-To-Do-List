import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-header.component.html',
  styleUrl: './todo-header.component.css'
})
export class TodoHeaderComponent {
  private todoService = inject(TodoService);
  
  newTodoTitle = '';

  addTodo(): void {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
    }
  }

  toggleAll(): void {
    this.todoService.toggleAll();
  }

  get hasTodos(): boolean {
    return this.todoService.todos().length > 0;
  }
}
