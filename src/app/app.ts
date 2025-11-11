import { Component } from '@angular/core';
import { TodoHeaderComponent } from './components/todo-header/todo-header.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoFooterComponent } from './components/todo-footer/todo-footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TodoHeaderComponent,
    TodoListComponent,
    TodoFooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
