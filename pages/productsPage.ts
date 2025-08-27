import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class ProductsPage extends BasePage {
	readonly basketDropdown: Locator;
	readonly basketButton: Locator;
	readonly productsPage: Page;
    readonly countInBasket: Locator;
	readonly dropDownBasket: Locator;
    readonly product: Locator;

	constructor(page: Page) {
		super(page);
		this.basketDropdown = page.locator('#dropdownBasket');
		this.basketButton = page.getByRole('button').filter({ hasText: 'Перейти в корзину' });
		this.productsPage = page;
        this.countInBasket = page.locator('#dropdownBasket').locator('span');
		this.dropDownBasket = page.locator('//*[@aria-labelledby="dropdownBasket"]');
        this.product = page.locator('[data-product="1"]').getByRole('button')
	}

	async getCountNotesInBasket(): Promise<any> {
        let count = await this.productsPage.locator('#basketContainer > span').innerText();
        return count;
    }

	async getScreenshot(): Promise<any> {
		await this.dropDownBasket.isVisible();
		return await this.dropDownBasket.screenshot({type: 'png', timeout: 2000});
	}

	async openDropdown(): Promise<void> {
		await this.basketDropdown.click();
		await this.dropDownBasket.isVisible();
	}
	
	async goBasketButton(): Promise<void> {
		await this.basketButton.click();
	}

	async buyProduct(): Promise<void> {
		await this.product.click();
	}
}