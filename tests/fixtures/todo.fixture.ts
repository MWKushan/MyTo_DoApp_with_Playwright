import { test as base } from '@playwright/test';
import { TodoPage } from '../../pages/TodoPage';
import { TODO_ITEMS } from '../../test-data/testData';

// Extend base test with TodoPage fixture
export type TodoFixtures = {
  todoPage: TodoPage;
  todoPageWithItems: TodoPage;
  todoPageWithMixedItems: TodoPage;
};

export const test = base.extend<TodoFixtures>({
  // Fresh TodoPage navigated to base URL
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },

  // TodoPage pre-populated with all TODO_ITEMS
  todoPageWithItems: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addMultipleTodos(TODO_ITEMS);
    await use(todoPage);
  },

  // TodoPage with first 3 items added and the first one completed
  todoPageWithMixedItems: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await todoPage.addMultipleTodos(TODO_ITEMS.slice(0, 3));
    await todoPage.completeTodo(0);
    await use(todoPage);
  },
});

export { expect } from '@playwright/test';
