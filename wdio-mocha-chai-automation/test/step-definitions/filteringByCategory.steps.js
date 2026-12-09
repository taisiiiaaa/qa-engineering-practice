import { When, Then } from "@wdio/cucumber-framework"
import { assert } from "chai"

import ProductsPage from "../pageobjects/products.page.js"

When("the user selects the {string} category", async (categoryName) => {
  await ProductsPage.selectCategory(categoryName)
})

Then(
  "products from the {string} category should be displayed",
  async (categoryName) => {
    const productNames = await ProductsPage.getProductNames()

    assert.lengthOf(productNames, 3)
  },
)
