# Component Reference

This document outlines reusable and feature-specific components used in the Give Back Dashboard.

## Base Components

**Card**

- Wrapper for dashboard sections
- Built using ShadCN UI card primitives
- Accepts children with optional title, icon, and actions props

**StatBlock**

- Displays compact stats
- Typically includes a label, value, optional icon, contextual note, and vertical 3 dot menu icon in the top right

**ProgressBar**

- Visual representation of goal completion
- Accepts current value and max
- Optional label and color variants

**Chart**

- Used to visualize donation trends over time
- Built with Recharts
- Supports multiple time views and series types

## Feature-Specific Components

**OverviewCard**

- Typically includes a title, insight, icon, and ProgressBar that tracks goal and current progress, and CTA
- Displays current performance and remaining goal

**SocialPostCard**

- Previews a social media post
- Includes title, content, image, and basic actions

**GrowthSuggestionCard**

- Suggests ways to increase impact
- Includes title, description, and a CTA button

**DataHighlightGrid**

- Grid layout for the dashboard's top-center metrics
- Renders multiple StatBlocks based on data

## Layout and Utility

**DashboardLayout**

- Defines page structure and responsive layout
- Used in the main route for grid-based layout

**useDonationStore**

- Zustand store
- Tracks current goal, selected time range, donation data, and chart state

## Optional Enhancements

**GoalFormModal**

- Modal for editing or creating new giving goals

**EventCreationForm**

- Form for setting up new volunteer events

**EditableSocialPost**

- WYSIWYG version of the social post card
