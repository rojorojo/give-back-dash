# Data Models

Mock data is stored as JSON files under `app/data/` and typed with TypeScript interfaces.

## Donation Summary

**File:** donationSummary.json  
**Fields:**

- mealsDonated
- goal
- teamsSponsored
- volunteerHours
- localEvents
- employeeVolunteers
- schoolPrograms

## Chart Data

**File:** donationTrends.json  
**Fields:**

- quarter
- actual
- goal
- projection

## Social Posts

**File:** socialPosts.json  
**Fields:**

- id
- title
- content
- image

## Growth Suggestions

**File:** suggestions.json  
**Fields:**

- id
- title
- description
- cta

## Folder Structure

**Path:** app/data/

- donationSummary.json
- donationTrends.json
- socialPosts.json
- suggestions.json
