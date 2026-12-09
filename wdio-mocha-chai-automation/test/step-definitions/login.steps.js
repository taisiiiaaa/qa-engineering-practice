import { Given, When, Then } from "@wdio/cucumber-framework"
import { expect } from "chai"

import LoginPage from "../pageobjects/login.page.js"

Given("the user has not registered an account", async () => {})

Given("the user is on login page", async () => {
  await LoginPage.open()
})

When(
  "the user enters their credentials for an unregistered account",
  async () => {
    const email = "test1111@gmail.com"
    const password = "11111111"

    await LoginPage.login(email, password)
  },
)

Then("the user should not be logged in", async () => {
  expect(await LoginPage.isLoginFormDisplayed()).to.be.true
})

Then("an error message should be displayed", async () => {
  expect(await LoginPage.getErrorMessage()).to.equal(
    "Invalid email or password",
  )
})
