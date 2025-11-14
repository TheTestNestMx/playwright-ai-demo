# QA Practice Website - Test Plan

## Application Overview

The QA Practice website (https://www.qa-practice.com/) is a testing practice platform designed to help both manual and automated testers gain practical skills. The platform provides a structured collection of web UI components with progressive complexity, making it ideal for learning test automation fundamentals.

**Key Features:**
- Single UI elements (inputs, buttons, checkboxes, dropdowns, text areas)
- Interactive elements (alerts, pop-ups, drag-and-drop, iframes, tabs)
- Form validation with clear requirements
- Immediate feedback on user interactions
- Beginner-friendly structure with recommended starting points

## Test Scenarios

### 1. Text Input Validation

**URL:** https://www.qa-practice.com/elements/input/simple
**Seed:** `tests/seed.spec.ts`

#### 1.1 Submit Valid Text Input
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/input/simple
2. Locate the "Text string" input field
3. Enter a valid text string "test-input_123" (contains letters, numbers, underscore, hyphen)
4. Press Enter key to submit

**Expected Results:**
- Input is accepted without validation errors
- Page displays the submitted text
- Confirmation message or result section shows the entered text

#### 1.2 Validate Empty Input Rejection
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/input/simple
2. Locate the "Text string" input field
3. Leave the field empty
4. Press Enter key to submit

**Expected Results:**
- Validation error appears indicating field is required
- Form does not submit
- Input field shows validation state (error styling)

#### 1.3 Validate Minimum Length Requirement
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/input/simple
2. Locate the "Text string" input field
3. Enter a single character "a"
4. Press Enter key to submit

**Expected Results:**
- Validation error appears indicating minimum 2 characters required
- Form does not submit

#### 1.4 Validate Maximum Length Requirement
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/input/simple
2. Locate the "Text string" input field
3. Enter a string with 26 characters "abcdefghijklmnopqrstuvwxyz"
4. Press Enter key to submit

**Expected Results:**
- Validation error appears indicating maximum 25 characters allowed
- Form does not submit

### 2. Button Interaction

**URL:** https://www.qa-practice.com/elements/button/simple
**Seed:** `tests/seed.spec.ts`

#### 2.1 Click Simple Button
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/button/simple
2. Locate the button labeled "Click"
3. Click the button

**Expected Results:**
- Button is clickable and responsive
- Confirmation message appears after clicking
- Message confirms that the button was pressed successfully

#### 2.2 Verify Button Label
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/button/simple
2. Locate the interactive button on the page
3. Read the button's text label

**Expected Results:**
- Button is labeled "Click"
- Label is clearly visible and readable

### 3. Checkbox Functionality

**URL:** https://www.qa-practice.com/elements/checkbox/single
**Seed:** `tests/seed.spec.ts`

#### 3.1 Check and Uncheck Checkbox
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/checkbox/single
2. Locate the checkbox element
3. Click to check the checkbox
4. Verify checkbox is selected
5. Click again to uncheck the checkbox
6. Verify checkbox is unselected

**Expected Results:**
- Checkbox toggles between checked and unchecked states
- Visual indicator shows current state
- State persists until changed

### 4. Dropdown Selection

**URL:** https://www.qa-practice.com/elements/select/single
**Seed:** `tests/seed.spec.ts`

#### 4.1 Select Option from Dropdown
**Steps:**
1. Navigate to https://www.qa-practice.com/elements/select/single
2. Locate the dropdown/select element
3. Click to open the dropdown
4. Select a specific option from the list
5. Submit the form or verify selection

**Expected Results:**
- Dropdown opens and displays available options
- Selected option is highlighted
- Form accepts the selection
- Confirmation or result displays the selected value

## Test Execution Notes

- All tests should be executed on Chrome browser only
- Tests assume a blank/fresh starting state for each scenario
- Each test is independent and can be run in any order
- Validation messages and UI feedback may vary; tests should be flexible to match actual implementation
