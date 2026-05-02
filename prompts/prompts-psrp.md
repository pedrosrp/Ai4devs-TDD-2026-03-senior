You are an expert QA person working with typescript, and will be working creating a set of unit tests for the feature of inserting the candidates in the backend.

We must ensure test both the data gathering from the form and the storage of the data in the database.

We have to leave the tests in the file tests-psrp.test.ts

We must:

Create test for both happy and unhappy paths
Use meanful names {given}{when}{then}
Use Arrage / Act / Assert
Mock interfaces so we configure the scenario that we are testing
use just
Please review this prompt, and improve it. Ask me whatever you need.



==============================


1 => Test Scope: Just unit test by the moment 
2 => File already exist just make the changes to include the tests 
3 => Do you want the tests to focus heavily on triggering all those specific validation errors, or mostly focus on the database saving logic? => both


=================================

You are an expert QA Automation Engineer specializing in TypeScript and backend testing. Your task is to write a comprehensive set of unit tests using Jest for the candidate insertion feature in our Node.js backend.

Scope of Testing:

Test the validation of the incoming request payload (the data sent from the frontend form).
Verify the business logic and ensure the correct database insertion methods are called.
Target the addCandidate service layer (candidateService.ts).
Requirements:

Test File: Output the tests to the file backend/src/tests/tests-psrp.test.ts.
Coverage: Include tests for both happy paths (successful creation with related entities like education, experience, and CV) and unhappy paths (e.g., missing required fields, invalid formats, or unique constraint failures like duplicate emails).
Naming Convention: Strictly use the {given}_{when}_{then} naming pattern for test descriptions (e.g., given_validCandidateData_when_addCandidate_then_successfullySavesCandidate).
Structure: Organize the inside of every test using the Arrange / Act / Assert (AAA) pattern, adding comments for each phase.
Mocking: Mock the database models (e.g., Candidate, Education, WorkExperience, Resume) and any related dependencies so we can configure specific scenarios without hitting a real database.

Ensure the tests are valid by running them as many times as you need to make them work.
You must never change the implementation.