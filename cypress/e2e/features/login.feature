Feature: OrangeHRM Login

  Scenario: Successful login with valid credentials
    Given user navigates to login page
    When user enters valid username and password
    And user clicks on login button
    Then user should see dashboard page
