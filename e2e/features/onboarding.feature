Feature: First test to see Detox launching on simulators

  @tests @tabRoutes
  Scenario: I execute Detox test
    Given I press 'History' on Tab Navigation
    Then I press 'More' on Tab Navigation
    Then I press 'Home' on Tab Navigation

  @tests @home
  Scenario: I execute Detox test
    Then I press 'Popular' on Category Menu
    Given I press 'Popular' on View All
    Given I press 'Featured' on Category Menu
    Given I press 'Featured' on View All
