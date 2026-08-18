import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;

  // Locators
  readonly newTodoInput: Locator;
  readonly toggleAllCheckbox: Locator;
  readonly todoList: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedBtn: Locator;
  readonly filterAll: Locator;
  readonly filterActive: Locator;
  readonly filterCompleted: Locator;
  readonly main: Locator;
  readonly footer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput     = page.locator('.new-todo');
    this.toggleAllCheckbox = page.locator('.toggle-all');
    this.todoList         = page.locator('.todo-list');
    this.todoCount        = page.locator('.todo-count');
    this.clearCompletedBtn = page.locator('.clear-completed');
    this.filterAll        = page.locator('.filters >> text=All');
    this.filterActive     = page.locator('.filters >> text=Active');
    this.filterCompleted  = page.locator('.filters >> text=Completed');
    this.main             = page.locator('.main');
    this.footer           = page.locator('.footer');
  }

  // ─── Navigation ────────────────────────────────────────────────────────────

  async goto(): Promise<void> {
    await this.page.goto('/examples/react/dist/');
    await expect(this.newTodoInput).toBeVisible();
  }

  // ─── Add Todos ─────────────────────────────────────────────────────────────

  async addTodo(text: string): Promise<void> {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async addMultipleTodos(items: string[]): Promise<void> {
    for (const item of items) {
      await this.addTodo(item);
    }
  }

  // ─── Todo Items ────────────────────────────────────────────────────────────

  getTodoItem(index: number): Locator {
    return this.todoList.locator('li').nth(index);
  }

  getTodoByText(text: string): Locator {
    return this.todoList.locator('li').filter({ hasText: text });
  }

  getTodoLabel(index: number): Locator {
    return this.getTodoItem(index).locator('label');
  }

  getTodoCheckbox(index: number): Locator {
    return this.getTodoItem(index).locator('.toggle');
  }

  getTodoDeleteButton(index: number): Locator {
    return this.getTodoItem(index).locator('.destroy');
  }

  getTodoEditInput(index: number): Locator {
    return this.getTodoItem(index).locator('.edit');
  }

  // ─── Complete / Uncomplete ─────────────────────────────────────────────────

  async completeTodo(index: number): Promise<void> {
    await this.getTodoCheckbox(index).check();
  }

  async uncompleteTodo(index: number): Promise<void> {
    await this.getTodoCheckbox(index).uncheck();
  }

  async toggleAllTodos(): Promise<void> {
    await this.toggleAllCheckbox.click();
  }

  // ─── Edit ──────────────────────────────────────────────────────────────────

  async editTodo(index: number, newText: string): Promise<void> {
    await this.getTodoLabel(index).dblclick();
    const editInput = this.getTodoEditInput(index);
    await editInput.fill(newText);
    await editInput.press('Enter');
  }

  async editTodoWithEscape(index: number, partialText: string): Promise<void> {
    const originalText = await this.getTodoLabel(index).innerText();
    await this.getTodoLabel(index).dblclick();
    const editInput = this.getTodoEditInput(index);
    await editInput.fill(partialText);
    await editInput.press('Escape');
    // text should revert
    await expect(this.getTodoLabel(index)).toHaveText(originalText);
  }

  async editTodoWithBlur(index: number, newText: string): Promise<void> {
    await this.getTodoLabel(index).dblclick();
    const editInput = this.getTodoEditInput(index);
    await editInput.fill(newText);
    await editInput.blur();
  }

  // ─── Delete ────────────────────────────────────────────────────────────────

  async deleteTodo(index: number): Promise<void> {
    const item = this.getTodoItem(index);
    await item.hover();
    await this.getTodoDeleteButton(index).click();
  }

  // ─── Filters ───────────────────────────────────────────────────────────────

  async filterByAll(): Promise<void> {
    await this.filterAll.click();
  }

  async filterByActive(): Promise<void> {
    await this.filterActive.click();
  }

  async filterByCompleted(): Promise<void> {
    await this.filterCompleted.click();
  }

  // ─── Clear Completed ───────────────────────────────────────────────────────

  async clearCompleted(): Promise<void> {
    await this.clearCompletedBtn.click();
  }

  // ─── Assertions ────────────────────────────────────────────────────────────

  async expectTodoCount(count: number): Promise<void> {
    await expect(this.todoList.locator('li')).toHaveCount(count);
  }

  async expectTodoText(index: number, text: string): Promise<void> {
    await expect(this.getTodoLabel(index)).toHaveText(text);
  }

  async expectTodoCompleted(index: number): Promise<void> {
    await expect(this.getTodoItem(index)).toHaveClass(/completed/);
  }

  async expectTodoActive(index: number): Promise<void> {
    await expect(this.getTodoItem(index)).not.toHaveClass(/completed/);
  }

  async expectCounterText(text: string): Promise<void> {
    await expect(this.todoCount).toHaveText(text);
  }

  async expectFooterVisible(): Promise<void> {
    await expect(this.footer).toBeVisible();
  }

  async expectFooterHidden(): Promise<void> {
    await expect(this.footer).toBeHidden();
  }

  async expectMainVisible(): Promise<void> {
    await expect(this.main).toBeVisible();
  }

  async expectMainHidden(): Promise<void> {
    await expect(this.main).toBeHidden();
  }

  async expectClearCompletedVisible(): Promise<void> {
    await expect(this.clearCompletedBtn).toBeVisible();
  }

  async expectClearCompletedHidden(): Promise<void> {
    await expect(this.clearCompletedBtn).toBeHidden();
  }

  async getActiveTodoCount(): Promise<number> {
    return this.todoList.locator('li:not(.completed)').count();
  }

  async getCompletedTodoCount(): Promise<number> {
    return this.todoList.locator('li.completed').count();
  }

  async getAllTodoCount(): Promise<number> {
    return this.todoList.locator('li').count();
  }
}
