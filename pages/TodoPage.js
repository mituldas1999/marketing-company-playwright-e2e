
class TodoPage {
  constructor(page) {
    this.page = page;

    this.todoInput = page.getByTestId('text-input');
    this.todoItems = page.getByTestId('todo-item');
    this.todoLabels = page.getByTestId('todo-item-label');

    this.activeFilter = page.getByRole('link', {
      name: 'Active'
    });

    this.completedFilter = page.getByRole('link', {
      name: 'Completed'
    });

    this.allFilter = page.getByRole('link', {
      name: 'All'
    });

    this.clearCompletedButton = page.getByRole('button', {
      name: 'Clear completed'
    });
  }

  async open() {
    await this.page.goto(
      'https://todomvc.com/examples/react/dist/'
    );
  }

  async addTodo(todo) {
    await this.todoInput.fill(todo);
    await this.todoInput.press('Enter');
  }

  async addMultipleTodos(todos) {
    for (const todo of todos) {
      await this.addTodo(todo);
    }
  }

  getTodo(todo) {
    return this.todoItems.filter({
      has: this.page.getByText(todo, { exact: true })
    });
  }

  async completeTodo(todo) {
    await this.getTodo(todo)
      .getByTestId('todo-item-toggle')
      .check();
  }

  async uncompleteTodo(todo) {
    await this.getTodo(todo)
      .getByTestId('todo-item-toggle')
      .uncheck();
  }

  async deleteTodo(todo) {
    const item = this.getTodo(todo);
    await item.hover();
    await item.locator('button.destroy').click();
  }

  async editTodo(oldTodo, newTodo) {
    const item = this.getTodo(oldTodo);

    await item.getByTestId('todo-item-label').dblclick();

    const editInput = item.locator('input.edit');

    await editInput.fill(newTodo);
    await editInput.press('Enter');
  }

  async clearCompleted() {
    await this.clearCompletedButton.click();
  }

  async showActive() {
    await this.activeFilter.click();
  }

  async showCompleted() {
    await this.completedFilter.click();
  }

  async showAll() {
    await this.allFilter.click();
  }
}

module.exports = { TodoPage };
