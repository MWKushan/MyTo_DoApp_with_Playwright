import { test, expect } from '../fixtures/todo.fixture';
import { TODO_ITEMS } from '../../test-data/testData';
import { buildCounterText } from '../../utils/helpers';

test.describe('Delete Todo', () => {
  test('should delete a todo item using the destroy button', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const countBefore = await page.getAllTodoCount();
    await page.deleteTodo(0);
    await page.expectTodoCount(countBefore - 1);
  });

  test('should remove the correct todo item', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const secondItem = TODO_ITEMS[1];
    await page.deleteTodo(0); // delete first item
    await page.expectTodoText(0, secondItem);
  });

  test('should update counter after deleting an active todo', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const total = TODO_ITEMS.length;
    await page.deleteTodo(0);
    await page.expectCounterText(buildCounterText(total - 1));
  });

  test('should hide main and footer when last todo is deleted', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await todoPage.deleteTodo(0);
    await todoPage.expectMainHidden();
    await todoPage.expectFooterHidden();
  });

  test('should delete all todos one by one', async ({ todoPageWithItems }) => {
    const page = todoPageWithItems;
    const total = await page.getAllTodoCount();
    for (let i = 0; i < total; i++) {
      await page.deleteTodo(0);
    }
    await page.expectTodoCount(0);
    await page.expectMainHidden();
    await page.expectFooterHidden();
  });
});
