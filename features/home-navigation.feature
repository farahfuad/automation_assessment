@runall
Feature: Home page navigation
  As a visitor
  I want to navigate from the home page to Explore and Map
  So that I can find places and view them on a map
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
