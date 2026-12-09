import { Given, When, Then } from "@wdio/cucumber-framework"
import { expect } from "chai"

import ProductsPage from "../pageobjects/products.page.js"
import ProductDetailsPage from "../pageobjects/productDetails.page.js"
import LoginPage from "../pageobjects/login.page.js"
import RegisterPage from "../pageobjects/register.page.js"
import CartPage from "../pageobjects/cart.page.js"

import testUsers from "../data/testUsers.js"

Given("the user has {int} products in the cart", async (quantity) => {
  await RegisterPage.open()
  await RegisterPage.register(testUsers.registeredUser)

  await LoginPage.open()
  await LoginPage.login(
    testUsers.registeredUser.email,
    testUsers.registeredUser.password,
  )

  await ProductsPage.open()
  await ProductsPage.openProduct("Hammer")

  await ProductDetailsPage.addToCart(quantity)

  expect(await ProductDetailsPage.getCartBadgeCount()).to.equal(quantity)
})

Given("the user is on the cart page", async () => {
  await CartPage.open()
})

When("the user removes one product from the cart", async () => {
  const productQuantity = await CartPage.getProductQuantity()

  if (productQuantity === 2) {
    await CartPage.changeProductQuantity(productQuantity - 1)
  } else {
    await CartPage.removeProduct()
  }

  await ProductDetailsPage.waitForCartBadgeCount(1)
})

Then("the cart should contain one product", async () => {
  expect(await ProductDetailsPage.getCartBadgeCount()).to.equal(1)

  const productQuantity = await CartPage.getProductQuantity()

  expect(productQuantity).to.equal(1)
})
