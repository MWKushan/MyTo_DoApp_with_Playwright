import { test, expect } from '../fixtures/todo.fixture';
import { SINGLE_TODO, BLANK_TODO, LONG_TODO, SPECIAL_CHAR_TODO, TODO_ITEMS } from '../../test-data/testData';
import { buildCounterText } from '../../utils/helpers';

test.describe('Add Todo', () => {
  test('should render the app with empty input on load', async ({ todoPage }) => {
    await expect(todoPage.newTodoInput).toBeVisible();
    await expect(todoPage.newTodoInput).toHaveAttribute('placeholder', 'What needs to be done?');
    await todoPage.expectMainHidden();
    await todoPage.expectFooterHidden();
  });

  test('should add a single todo item', async ({ todoPage }) => {
    await todoPage.addTodo(SINGLE_TODO);
    await todoPage.expectTodoCount(1);
    await todoPage.expectTodoText(0, SINGLE_TODO);
  });

  test('should clear the input field after adding a todo', async ({ todoPage }) => {
    await todoPage.addTodo(SINGLE_TODO);
    await expect(todoPage.newTodoInput).toHaveValue('');
  });

  test('should display item count after adding todos', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await todoPage.expectCounterText(buildCounterText(1));

    await todoPage.addTodo(TODO_ITEMS[1]);
    await todoPage.expectCounterText(buildCounterText(2));
  });

  test('should show main section and footer when todos exist', async ({ todoPage }) => {
    await todoPage.addTodo(SINGLE_TODO);
    await todoPage.expectMainVisible();
    await todoPage.expectFooterVisible();
  });

  test('should add multiple todo items', async ({ todoPage }) => {
    await todoPage.addMultipleTodos(TODO_ITEMS);
    await todoPage.expectTodoCount(TODO_ITEMS.length);
    for (let i = 0; i < TODO_ITEMS.length; i++) {
      await todoPage.expectTodoText(i, TODO_ITEMS[i]);
    }
  });

  test('should trim whitespace from a todo item', async ({ todoPage }) => {
    await todoPage.addTodo('  trimmed text  ');
    // await todoPage.page.waitForTimeout(2000);
    await todoPage.expectTodoText(0, 'trimmed text');
    // await todoPage.page.waitForTimeout(2000);
  });

  test('should not add a blank todo item', async ({ todoPage }) => {
    await todoPage.addTodo(BLANK_TODO);
    await todoPage.expectTodoCount(0);
  });

  test('should handle a long todo item', async ({ todoPage }) => {
    await todoPage.addTodo(LONG_TODO);

    await todoPage.expectTodoText(0, LONG_TODO);
    //  await todoPage.page.waitForTimeout(2000);
  });

  test('should handle special characters in a todo', async ({ todoPage }) => {
    await todoPage.addTodo(SPECIAL_CHAR_TODO);
    await todoPage.expectTodoText(0, SPECIAL_CHAR_TODO);
    //  await todoPage.page.waitForTimeout(2000);
  });

  test('should add todos in order (newest last)', async ({ todoPage }) => {
    await todoPage.addTodo(TODO_ITEMS[0]);
    await todoPage.addTodo(TODO_ITEMS[1]);
    // await todoPage.expectTodoawait page.getByRole('combobox', { name: 'Search' }).click();Text(0, TODO_ITEMS[0]);
    await todoPage.expectTodoText(1, TODO_ITEMS[1]);
  });
});

// test('mock API response', async ({ page }) => {
//   // Intercept the real API call and return fake data
//   await page.route('https://jsonplaceholder.typicode.com/todos', route => {
//     route.fulfill({
//       status: 200,
//       contentType: 'application/json',
//       body: JSON.stringify([{ id: 1, title: 'My Mocked Todo', completed: false }])
//     });
//   });

//   await page.goto('https://jsonplaceholder.typicode.com/todos');
//   await page.waitForTimeout(5000);
//   // Verify the mocked response is shown in the browser
//   await expect(page.locator('body')).toContainText('My Mocked Todo');
// });

// test('mock API 500 error', async ({ page }) => {
//   // Intercept and return a 500 server error
//   await page.route('https://jsonplaceholder.typicode.com/todos', route => {
//     route.fulfill({
//       status: 500,
//       contentType: 'application/json',
//       body: JSON.stringify({ error: 'Internal Server Error' })
//     });
//   });

//   await page.goto('https://jsonplaceholder.typicode.com/todos');
//   await page.waitForTimeout(5000);
//   // Verify the error response is shown in the browser
//   await expect(page.locator('body')).toContainText('Internal Server Error');
// });

// test('mock API 401 error', async ({ page }) => {
//   // Intercept and return a 401 unauthorized error
//   await page.route('https://jsonplaceholder.typicode.com/todos', route => {
//     route.fulfill({
//       status: 401,
//       contentType: 'application/json',
//       body: JSON.stringify({ error: 'Unauthorized' })
//     });
//   });

//   await page.goto('https://jsonplaceholder.typicode.com/todos');
//   await page.waitForTimeout(5000);
//   // Verify the error response is shown in the browser
//   await expect(page.locator('body')).toContainText('Unauthorized');
// });


