import { Given, When, Then } from "@wdio/cucumber-framework"
import { expect } from "chai"

import ProductDetailsPage from "../pageobjects/productDetails.page.js"
import ProductsPage from "../pageobjects/products.page.js"

Given("the user is not signed in to their account", async () => {})

Given("the user is on product details page", async () => {
  await ProductsPage.open()
  await ProductsPage.openProduct("Hammer")

  await ProductDetailsPage.addToFavoritesBtn.waitForDisplayed({
    timeout: 5000,
    timeoutMsg: "Add to favorites button was not displayed",
  })
})

When("the user tries to add the product to favorites", async () => {
  await ProductDetailsPage.addToFavoritesBtn.click()
})

Then("an error message should appear", async () => {
  expect(await ProductDetailsPage.getErrorMessage()).to.equal(
    "Unauthorized, can not add product to your favorite list.",
  )
})
