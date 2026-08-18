import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS, FILTER_LABELS } from '../../test-data/testData';

test.describe('Filter Todos', () => {
  test('should display "All" filter as selected by default', async ({ todoPageWithItems }) => {
    await expect(todoPageWithItems.filterAll).toHaveClass(/selected/);
  });

  test('"All" filter should show all todos', async ({ todoPageWithMixedItems }) => {
    const page = todoPageWithMixedItems;
    await page.filterByAll();
    // 3 items were added (indices 0-2), first is completed
    await page.expectTodoCount(3);
  });

  test('"Active" filter should show only active todos', async ({ todoPageWithMixedItems }) => {
    const page = todoPageWithMixedItems;
    await page.filterByActive();
    // 3 items total, 1 completed → 2 active
    await page.expectTodoCount(2);
    const count = await page.getAllTodoCount();
    for (let i = 0; i < count; i++) {
      await page.expectTodoActive(i);
    }
  });

  test('"Completed" filter should show only completed todos', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    await page.filterByCompleted();
    // 1 item is completed
    await page.expectTodoCount(1);
    await page.expectTodoCompleted(0);
  });

  test('should update "Active" filter count after completing a todo', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.completeTodo(0);
    await page.filterByActive();
    await page.expectTodoCount(TODO_ITEMS.length - 1);
  });

  test('should update "Completed" filter count after completing a todo', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.completeTodo(0);
    await page.filterByCompleted();
    await page.expectTodoCount(1);
  });

  test('should persist filter selection on page reload', async ({ todoPageWithMixedItems }) => {
    const page = todoPageWithMixedItems;
    await page.filterByActive();
    await page.page.reload();
    await expect(page.filterActive).toHaveClass(/selected/);
  });

  test('should highlight the correct filter link', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;

    await page.filterByActive();
    await expect(page.filterActive).toHaveClass(/selected/);
    await expect(page.filterAll).not.toHaveClass(/selected/);
    await expect(page.filterCompleted).not.toHaveClass(/selected/);

    await page.filterByCompleted();
    await expect(page.filterCompleted).toHaveClass(/selected/);

    await page.filterByAll();
    await expect(page.filterAll).toHaveClass(/selected/);
  });

  test('"All" filter should show completed and active items together', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    await page.filterByCompleted();
    await page.filterByAll();
    await page.expectTodoCount(3);
  });
});
