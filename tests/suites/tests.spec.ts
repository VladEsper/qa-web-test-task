import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/loginPage';
import { config } from '../../config/testConfig';
import { ProductsPage } from '../../pages/productsPage';
import { BasePage } from '../../pages/basePage';
import { emptyBasketResponse, inactiveProduct, promotionalProduct, otherProducts, promotionalNineProducts } from '../../helpers/mockData';


test.describe('Tests for store with empty basket', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let basePage: BasePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    basePage = new BasePage(page);
    
    await productsPage.mockBasket(emptyBasketResponse);
    await loginPage.navigate();
    await loginPage.login(config.credentials.username, config.credentials.password);
  });

  const productsCase = [
    {mock: inactiveProduct, count: '1', text: 'Test case 2. Transfer to the basket with 1 inactive product.'},
    {mock: promotionalProduct, count: '1', text: 'Test case 3. Go to the basket with 1 promotional product.'},
    {mock: promotionalNineProducts, count: '9', text: 'Test case 5. Transfer to a basket with 9 promotional products of the same name'},
  ]

  test('Test case 1. Transfer to an empty basket.', async ({ page }) => {
    expect(await productsPage.getCountNotesInBasket()).toEqual('0');
    await productsPage.basketDropdown.click();
    expect(await productsPage.basketDropdown).toBeVisible();
    await productsPage.goBasketButton.click();
    await expect(page).toHaveURL(/basket/);
  });

  for (const productsResult of productsCase) {
    test.only(`${productsResult.text}`, async ({ page, context }) => {
        await productsPage.mockBasket(productsResult.mock);
        await productsPage.buyProduct.click();
        expect(await productsPage.getCountNotesInBasket()).toEqual(productsResult.count);
        await productsPage.basketDropdown.click();
        expect(await productsPage.getScreenshot()).toMatchSnapshot();
        await productsPage.goBasketButton.click();
        await expect(page).toHaveURL(/basket/);
        await productsPage.pause();
    })
    };
});

test.describe('Tests for store with not empty basket', () => {
    let loginPage: LoginPage;
    let productsPage: ProductsPage;
    let basePage: BasePage;
  
    test.beforeEach(async ({ page }) => {
      loginPage = new LoginPage(page);
      productsPage = new ProductsPage(page);
      basePage = new BasePage(page);
      
      await productsPage.mockBasket(promotionalProduct);
      await loginPage.navigate();
      await loginPage.login(config.credentials.username, config.credentials.password);
    });

    test('Test case 4. Go to the basket with 9 different products.', async ({ page }) => {
        await productsPage.mockBasket(otherProducts);
        await productsPage.buyProduct.click();
        expect(await productsPage.getCountNotesInBasket()).toEqual('9');
        await productsPage.basketDropdown.click();
        expect(await productsPage.getScreenshot()).toMatchSnapshot();
        await productsPage.goBasketButton.click();
        await expect(page).toHaveURL(/basket/);
        await productsPage.pause();
    });
  });