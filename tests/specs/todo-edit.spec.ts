import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS, EDITED_TODO } from '../../test-data/testData';
import { buildCounterText } from '../../utils/helpers';

test.describe('Edit Todo', () => {
  test('should enter edit mode on double-click', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.getTodoLabel(0).dblclick();
    await expect(page.getTodoItem(0)).toHaveClass(/editing/);
  });

  test('should save edited text on Enter', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.editTodo(0, EDITED_TODO);
    await page.expectTodoText(0, EDITED_TODO);
  });

  test('should save edited text on blur', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.editTodoWithBlur(0, EDITED_TODO);
    await page.expectTodoText(0, EDITED_TODO);
  });

  test('should discard changes on Escape key', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const original = TODO_ITEMS[0];
    await page.getTodoLabel(0).dblclick();
    await page.getTodoEditInput(0).fill('Some changed text');
    await page.getTodoEditInput(0).press('Escape');
    await page.expectTodoText(0, original);
  });

  test('should trim whitespace when saving an edited todo', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.editTodo(0, '  trimmed edit  ');
    await page.expectTodoText(0, 'trimmed edit');
  });

  test('should delete the todo if edited text is empty', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const countBefore = await page.getAllTodoCount();
    await page.editTodo(0, '');
    await page.expectTodoCount(countBefore - 1);
  });

  test('should not affect counter when editing without changing completion', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    const total = TODO_ITEMS.length;
    await page.editTodo(0, EDITED_TODO);
    await page.expectCounterText(buildCounterText(total));
  });
});
