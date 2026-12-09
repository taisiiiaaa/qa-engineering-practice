import { When, Then } from "@wdio/cucumber-framework"
import { expect } from "chai"

import ProductDetailsPage from "../pageobjects/productDetails.page.js"
import ProductsPage from "../pageobjects/products.page.js"

When("the user opens the {string} product", async (productName) => {
  await ProductsPage.openProduct(productName)
})

When('the user clicks the "Add to cart" button', async () => {
  await ProductDetailsPage.addToCart()
})

Then("the basket should contain one product", async () => {
  expect(await ProductDetailsPage.getCartBadgeCount()).to.equal(1)
})
