import { Given, When, Then } from "@wdio/cucumber-framework"
import { should } from "chai"
import ProductsPage from "../pageobjects/products.page.js"

should()

Given("the user is on the main page", async () => {
  await ProductsPage.open()
})

When("the user selects 'Show only eco-friendly products'", async () => {
  await ProductsPage.selectEcoFriendly()
})

When(
  "the user sets the price range from ${int} to ${int}",
  async (min, max) => {
    await ProductsPage.selectPriceRange(min, max)
  },
)

Then("no products matching these criteria should be displayed", async () => {
  await ProductsPage.noProductsMessage.waitForDisplayed({
    timeout: 5000,
    timeoutMsg: "No products found message was not displayed",
  })
  ;(await ProductsPage.isNoProductsMessageDisplayed()).should.be.true
})
