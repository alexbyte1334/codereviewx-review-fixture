# CodeReviewX Review Fixture

This repository is a small, intentionally simple fixture for testing the
CodeReviewX GitHub pull-request review workflow.

The test pull request adds a deliberately unsafe user lookup implementation.
The expected review should identify the unparameterized SQL query and explain
the safer alternative.
