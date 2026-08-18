import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS } from '../../test-data/testData';

test.describe('Persistence', () => {
  // NOTE: The React 19 TodoMVC implementation does not persist to localStorage.
  // Todos are held in component state only; a full page reload resets the list.

  test('should start with an empty list after a hard reload', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.page.reload();
    await page.expectTodoCount(0);
    await page.expectMainHidden();
    await page.expectFooterHidden();
  });

  test('should re-accept new todos after a reload', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.page.reload();
    await page.addTodo(TODO_ITEMS[0]);
    await page.expectTodoCount(1);
    await page.expectTodoText(0, TODO_ITEMS[0]);
  });

  test('input field should be empty and focusable after a reload', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.page.reload();
    await expect(page.newTodoInput).toBeVisible();
    await expect(page.newTodoInput).toHaveValue('');
  });
});

test.describe('Routing / Deep Links', () => {
  test('should show all todos when navigating to #/', async ({ todoPageWithMixedItems }) => {
    const page = todoPageWithMixedItems;
    await page.page.goto('/examples/react/dist/#/');
    await page.expectTodoCount(3);
  });

  test('should show only active todos when navigating to #/active', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    await page.page.goto('/examples/react/dist/#/active');
    await page.expectTodoCount(2);
  });

  test('should show only completed todos when navigating to #/completed', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    await page.page.goto('/examples/react/dist/#/completed');
    await page.expectTodoCount(1);
  });
});
