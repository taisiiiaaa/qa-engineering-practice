import { When, Then } from "@wdio/cucumber-framework"
import { expect } from "chai"

import ProductsPage from "../pageobjects/products.page.js"

When(
  "the user enters the word {string} in the search bar",
  async (searchTerm) => {
    await ProductsPage.searchForProducts(searchTerm)
  },
)

Then(
  "only the products containing {string} in their name should be displayed",
  async (searchTerm) => {
    const productNames = await ProductsPage.getProductNames()

    expect(productNames).to.not.be.empty

    productNames.forEach((name) => {
      expect(name.toLowerCase()).to.include(searchTerm.toLowerCase())
    })
  },
)
