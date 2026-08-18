import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS } from '../../test-data/testData';
import { buildCounterText } from '../../utils/helpers';

test.describe('Complete / Uncomplete Todos', () => {
  test('should mark a todo as complete', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.completeTodo(0);
    await page.expectTodoCompleted(0);
  });

  test('should uncheck a completed todo', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.completeTodo(0);
    await page.expectTodoCompleted(0);

    await page.uncompleteTodo(0);
    await page.expectTodoActive(0);
  });

  test('should update the counter when completing a todo', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const total = TODO_ITEMS.length;

    await page.completeTodo(0);
    await page.expectCounterText(buildCounterText(total - 1));
  });

  test('should show "Clear completed" button when a todo is completed', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.expectClearCompletedHidden();
    await page.completeTodo(0);
    await page.expectClearCompletedVisible();
  });

  test('should toggle all todos as complete', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    await page.toggleAllTodos();

    const count = await page.getAllTodoCount();
    for (let i = 0; i < count; i++) {
      await page.expectTodoCompleted(i);
    }
    await page.expectCounterText(buildCounterText(0));
  });

  test('should toggle all todos back to active when all are completed', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.toggleAllTodos(); // complete all
    await page.toggleAllTodos(); // uncomplete all

    const count = await page.getAllTodoCount();
    for (let i = 0; i < count; i++) {
      await page.expectTodoActive(i);
    }
    await page.expectCounterText(buildCounterText(count));
  });

  test('toggle-all checkbox should be checked when all todos are completed', async ({
    todoPageWithItems,
  }) => {
    const page = todoPageWithItems;
    await page.toggleAllTodos();
    await expect(page.toggleAllCheckbox).toBeChecked();
  });

  test('completing all individual todos checks the toggle-all checkbox', async ({
    todoPage,
  }) => {
    await todoPage.addMultipleTodos([TODO_ITEMS[0], TODO_ITEMS[1]]);
    await todoPage.completeTodo(0);
    await todoPage.completeTodo(1);
    await expect(todoPage.toggleAllCheckbox).toBeChecked();
  });
});
