import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS } from '../../test-data/testData';
import { buildCounterText } from '../../utils/helpers';

test.describe('Clear Completed', () => {
  test('should not show "Clear completed" when no todos are completed', async ({
    todoPageWithItems,
  }) => {
    await todoPageWithItems.expectClearCompletedHidden();
  });

  test('should show "Clear completed" when at least one todo is completed', async ({
    todoPageWithMixedItems,
  }) => {
    await todoPageWithMixedItems.expectClearCompletedVisible();
  });

  test('should remove all completed todos when clicked', async ({ todoPageWithMixedItems }) => {
    const page = todoPageWithMixedItems;
    // 1 completed, 2 active
    await page.clearCompleted();
    await page.expectTodoCount(2);
    // none should be completed after clear
    const count = await page.getAllTodoCount();
    for (let i = 0; i < count; i++) {
      await page.expectTodoActive(i);
    }
  });

  test('should hide "Clear completed" button after clearing', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    await page.clearCompleted();
    await page.expectClearCompletedHidden();
  });

  test('should update counter after clearing completed todos', async ({
    todoPageWithMixedItems,
  }) => {
    const page = todoPageWithMixedItems;
    // 2 active remain after clearing 1 completed
    await page.clearCompleted();
    await page.expectCounterText(buildCounterText(2));
  });

  test('should clear all todos when all are completed', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.toggleAllTodos();
    await page.clearCompleted();
    await page.expectTodoCount(0);
    await page.expectMainHidden();
    await page.expectFooterHidden();
  });

  test('active todos should remain after clearing completed ones', async ({ todoPage }) => {
    await todoPage.addMultipleTodos(TODO_ITEMS.slice(0, 3));
    await todoPage.completeTodo(1); // complete second item only
    await todoPage.clearCompleted();

    await todoPage.expectTodoCount(2);
    await todoPage.expectTodoText(0, TODO_ITEMS[0]);
    await todoPage.expectTodoText(1, TODO_ITEMS[2]);
  });
});
