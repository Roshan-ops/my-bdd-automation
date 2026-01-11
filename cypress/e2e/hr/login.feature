@auth @smoke
Feature: HR Authentication

  Scenario: Successful login with valid HR credentials
    Given I navigate to the "HR" login page
    When I login with "HR" credentials
    Then I should be redirected to the dashboard
