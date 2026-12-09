Feature: Adding a product to basket

  @cart
  Scenario: User can add a product to the basket
    Given the user is on the main page
    When the user opens the "Hammer" product
    And the user clicks the "Add to cart" button
    Then the basket should contain one product