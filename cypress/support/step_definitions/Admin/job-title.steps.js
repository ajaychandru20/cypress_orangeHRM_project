import { Given, Then, And } from "@badeball/cypress-cucumber-preprocessor";
import JobTitlePages from "../../../pages/JobTitlePages";

Given("user navigate to Admin field", () => {
  JobTitlePages.navigateToAdminPage();
});
Then("select the Jobtitle option from Job nav bar", () => {
  JobTitlePages.selectJobTitles();
});
Then("add the details using fixture file", () => {
  JobTitlePages.addJobTitles();
});
