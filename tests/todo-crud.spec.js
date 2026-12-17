
const { test, expect } = require('../fixtures/test-fixtures');
const { todos } = require('../test-data/todos');

test.describe('TodoMVC - CRUD Operations', () => {

  test('TC001 - Add multiple todo tasks', async ({ todoPage }) => {

    await todoPage.addMultipleTodos(todos.validTasks);

    await expect(todoPage.todoItems)
      .toHaveCount(todos.validTasks.length);

    for (const task of todos.validTasks) {
      await expect(todoPage.getTodo(task)).toBeVisible();
    }
  });

  test('TC002 - Complete a todo task', async ({ todoPage }) => {

    await todoPage.addTodo(todos.singleTask);

    await todoPage.completeTodo(todos.singleTask);

    await expect(
      todoPage.getTodo(todos.singleTask)
        .getByTestId('todo-item-toggle')
    ).toBeChecked();
  });

  test('TC003 - Uncomplete a todo task', async ({ todoPage }) => {

    await todoPage.addTodo(todos.singleTask);

    await todoPage.completeTodo(todos.singleTask);

    await todoPage.uncompleteTodo(todos.singleTask);

    await expect(
      todoPage.getTodo(todos.singleTask)
        .getByTestId('todo-item-toggle')
    ).not.toBeChecked();
  });

  test('TC004 - Edit an existing todo task', async ({ todoPage }) => {

    await todoPage.addTodo(todos.singleTask);

    await todoPage.editTodo(
      todos.singleTask,
      todos.updatedTask
    );

    await expect(
      todoPage.getTodo(todos.updatedTask)
    ).toBeVisible();

    await expect(
      todoPage.getTodo(todos.singleTask)
    ).toHaveCount(0);
  });

  test('TC005 - Delete a todo task', async ({ todoPage }) => {

    await todoPage.addTodo(todos.singleTask);

    await todoPage.deleteTodo(todos.singleTask);

    await expect(todoPage.todoItems).toHaveCount(0);
  });

});
