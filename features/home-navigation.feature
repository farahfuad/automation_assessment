@runall
Feature: Home page navigation

@test1
  Scenario: Browse all places from the home page
    Given User is already at Home page
    When User click the “Browse all places” link
    Then System redirects the user to the Explore page

@test2
  Scenario: Open the map from the home page
    Given User is already at Home page
    When User click the “Open map” link
    Then System redirects the user to the Map page
