import { Given, When, Then } from "@wdio/cucumber-framework"
import { assert } from "chai"
import { $, browser } from "@wdio/globals"

import ProductsPage from "../pageobjects/products.page.js"

Given("the user is on the main page", async () => {
  await ProductsPage.open()
})

When("the user selects the {string} product", async (productName) => {
  await ProductsPage.openProduct(productName)
})

Then("the product details page should be displayed", async () => {
  assert.include(await browser.getUrl(), "/product/")
})

Then("the product name should be {string}", async (expectedProductName) => {
  const actualProductName = await $('[data-test="product-name"]').getText()

  assert.equal(actualProductName, expectedProductName)
})
