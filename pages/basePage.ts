import { Page, expect } from "@playwright/test";

export class BasePage {
	readonly page: Page;
	readonly url: string;

	constructor(page: Page) {
		this.page = page;
		this.url = 'https://enotes.pointschool.ru';
	}

	async navigate(): Promise<void> {
		await this.page.goto(this.url);
	}

	async pause(): Promise<void> {
		await this.page.pause();
	}

	async checkURL(url: string): Promise<void> {
		await expect(this.page).toHaveURL(url);
	}

	async mockBasket(output) {
		await this.page.route('https://enotes.pointschool.ru/basket/get**', async route => {
			await route.fulfill({json: output});
		})
	}

	async getUrl() {
		return this.page.url();
	}

}