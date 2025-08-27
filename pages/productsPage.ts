import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class ProductsPage extends BasePage {
	readonly basketDropdown: Locator;
	readonly goBasketButton: Locator;
	readonly productsPage: Page;
    readonly countInBasket: Locator;
	readonly dropDownBasket: Locator;
    readonly buyProduct: Locator;

	constructor(page: Page) {
		super(page);
		this.basketDropdown = page.locator('#dropdownBasket');
		this.goBasketButton = page.getByRole('button').filter({ hasText: 'Перейти в корзину' });
		this.productsPage = page;
        this.countInBasket = page.locator('#dropdownBasket').locator('span');
		this.dropDownBasket = page.locator('//*[@aria-labelledby="dropdownBasket"]');
        this.buyProduct = page.locator('[data-product="1"]').getByRole('button')
	}

	async getCountNotesInBasket(): Promise<any> {
        let count = await this.productsPage.locator('#basketContainer > span').innerText();
        return count;
    }

	async getScreenshot(): Promise<any> {
		await this.dropDownBasket.isVisible();
		return await this.dropDownBasket.screenshot({type: 'png', timeout: 2000});
	}
}