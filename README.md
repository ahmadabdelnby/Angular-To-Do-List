# 📝 Angular Todo List Application

A modern, professional Todo List application built with **Angular 20** using standalone components, signals for reactive state management, and a clean component-based architecture.

## ✨ Features

- ✅ **Create, Read, Update, Delete (CRUD)** operations for todos
- 🎯 **Filter todos** by status (All, Active, Completed)
- 💾 **Persistent storage** using localStorage
- 🔄 **Toggle all todos** at once
- 🗑️ **Clear completed** todos in one click
- 📱 **Responsive design** - works on all devices
- 🎨 **Clean UI** with muted green and orange colors (no gradients)
- ⚡ **Fast and lightweight** using Angular Signals
- ♿ **Accessible** with proper ARIA labels

## 🏗️ Project Structure

```
src/app/
├── components/           # Feature components
│   ├── todo-header/     # Header with input and toggle all
│   ├── todo-item/       # Individual todo item display
│   ├── todo-list/       # List container for todos
│   └── todo-footer/     # Footer with filters and stats
├── models/              # TypeScript interfaces and types
│   ├── todo.model.ts    # Todo interface
│   └── todo-filter.type.ts  # Filter type definition
├── services/            # Business logic and state management
│   └── todo.service.ts  # Todo service with Angular Signals
└── app component files  # Main app component
```

## 🎨 Design Principles

- **Component-Based Architecture**: Each feature is isolated in its own component
- **Separation of Concerns**: Business logic in services, presentation in components
- **Type Safety**: Full TypeScript typing for better IDE support and error prevention
- **Reactive State Management**: Using Angular Signals for efficient reactivity
- **Clean Code**: Well-documented, readable, and maintainable code
- **Accessibility First**: Proper semantic HTML and ARIA labels

## 🚀 Technologies Used

- **Angular 20** - Latest version with standalone components
- **TypeScript** - Type-safe JavaScript
- **Angular Signals** - Modern reactive state management
- **CSS3** - Custom styling with CSS variables
- **LocalStorage API** - Data persistence

## 📦 Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. Clone the repository
```bash
git clone <repository-url>
cd ToDo-List
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

## 🎯 Usage

### Adding a Todo
- Type your task in the input field
- Press **Enter** or click outside to add

### Completing a Todo
- Click the checkbox next to the todo item
- Completed todos are marked with a strikethrough

### Deleting a Todo
- Hover over the todo item
- Click the **X** button that appears

### Filtering Todos
- Click **All** to show all todos
- Click **Active** to show incomplete todos
- Click **Completed** to show completed todos

### Toggle All
- Click the arrow button in the header to toggle all todos at once

### Clear Completed
- Click **Clear completed** in the footer to remove all completed todos

## 🎨 Color Scheme

The application uses a professional color palette:

- **Primary Green** (#7cb342) - For active/incomplete todos
- **Primary Orange** (#ff9800) - For completed todos and delete actions
- **Neutral Grays** - For backgrounds and text
- **No Gradients** - Solid, muted colors for a clean look

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)

## 🧪 Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📚 Component Documentation

### TodoService
Central service managing all todo operations and state:
- `addTodo()` - Add a new todo
- `toggleTodo()` - Toggle completion status
- `deleteTodo()` - Remove a todo
- `toggleAll()` - Toggle all todos
- `clearCompleted()` - Remove completed todos
- `setFilter()` - Set current filter

### TodoHeaderComponent
Manages todo creation and toggle all functionality

### TodoItemComponent
Displays individual todo with checkbox and delete button

### TodoListComponent
Container for displaying filtered todo items

### TodoFooterComponent
Shows statistics and filter controls

## 🤝 Best Practices Implemented

✅ Standalone components (Angular 20 feature)  
✅ Angular Signals for reactive state  
✅ Smart/Presentational component pattern  
✅ TypeScript strict mode  
✅ Proper component encapsulation  
✅ Accessibility (ARIA labels)  
✅ Mobile-first responsive design  
✅ Clean, maintainable code  
✅ Comprehensive documentation  

## 📄 License

This project is open source and available for portfolio use.

## 👤 Author

Created as a professional portfolio project demonstrating modern Angular development practices.

---

**Perfect for adding to your resume/CV!** 🎓

This project showcases:
- Modern Angular development
- Clean architecture
- Component-based design
- State management with Signals
- Professional code organization
- Production-ready code quality
