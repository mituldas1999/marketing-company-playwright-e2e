
const { test, expect } = require('../fixtures/test-fixtures');

test.describe('TodoMVC - Filter Operations', () => {

  test.beforeEach(async ({ todoPage }) => {
    await todoPage.addMultipleTodos([
      'Node.js',
      'JavaScript',
      'Playwright',
      'API Testing'
    ]);

    await todoPage.completeTodo('Node.js');
    await todoPage.completeTodo('JavaScript');
  });

  test('TC006 - Verify Active filter', async ({ todoPage }) => {

    await todoPage.showActive();

    await expect(todoPage.todoItems).toHaveCount(2);

    await expect(todoPage.getTodo('Playwright')).toBeVisible();
    await expect(todoPage.getTodo('API Testing')).toBeVisible();
  });

  test('TC007 - Verify Completed filter', async ({ todoPage }) => {

    await todoPage.showCompleted();

    await expect(todoPage.todoItems).toHaveCount(2);

    await expect(todoPage.getTodo('Node.js')).toBeVisible();
    await expect(todoPage.getTodo('JavaScript')).toBeVisible();
  });

  test('TC008 - Verify All filter', async ({ todoPage }) => {

    await todoPage.showAll();

    await expect(todoPage.todoItems).toHaveCount(4);
  });

  test('TC009 - Clear completed tasks', async ({ todoPage }) => {

    await todoPage.clearCompleted();

    await expect(todoPage.todoItems).toHaveCount(2);

    await expect(todoPage.getTodo('Playwright')).toBeVisible();
    await expect(todoPage.getTodo('API Testing')).toBeVisible();
  });

});

