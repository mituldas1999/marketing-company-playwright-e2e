
const { test, expect } = require('@playwright/test');

test.describe('TodoMVC - Task Management', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://todomvc.com/');

    await page.getByRole('link', {
      name: 'React New',
      exact: true
    }).click();
  });

  test('should add multiple todo tasks', async ({ page }) => {
    const todoInput = page.getByTestId('text-input');

    const tasks = ['node', 'cast', 'list', 'loop', 'signal'];

    for (const task of tasks) {
      await todoInput.fill(task);
      await todoInput.press('Enter');
    }

    await expect(page.getByTestId('todo-item'))
      .toHaveCount(5);
  });

  test('should complete and filter todo tasks', async ({ page }) => {
    const todoInput = page.getByTestId('text-input');

    const tasks = ['node', 'cast', 'list', 'loop', 'signal'];

    for (const task of tasks) {
      await todoInput.fill(task);
      await todoInput.press('Enter');
    }

    const completeTask = async (task) => {
      const item = page.getByTestId('todo-item')
        .filter({ hasText: task });

      await item.getByTestId('todo-item-toggle').check();
    };

    await completeTask('node');
    await completeTask('cast');
    await completeTask('list');
    await completeTask('loop');

    await page.getByRole('link', { name: 'Active' }).click();

    await expect(
      page.getByTestId('todo-item')
    ).toHaveCount(1);

    await expect(
      page.getByText('signal', { exact: true })
    ).toBeVisible();

    await page.getByRole('link', { name: 'Completed' }).click();

    await expect(
      page.getByTestId('todo-item')
    ).toHaveCount(4);
  });

  test('should clear completed tasks', async ({ page }) => {
    const todoInput = page.getByTestId('text-input');

    await todoInput.fill('node');
    await todoInput.press('Enter');

    await todoInput.fill('cast');
    await todoInput.press('Enter');

    const nodeItem = page.getByTestId('todo-item')
      .filter({ hasText: 'node' });

    await nodeItem.getByTestId('todo-item-toggle').check();

    await page.getByRole('button', {
      name: 'Clear completed'
    }).click();

    await expect(
      page.getByTestId('todo-item')
    ).toHaveCount(1);

    await expect(
      page.getByText('cast', { exact: true })
    ).toBeVisible();
  });

});
