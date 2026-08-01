# SauceDemo Login Flow Test Plan

## 1.1 Standard user successful login

- Preconditions:
  - Browser is open on https://www.saucedemo.com.
  - The login form is visible with username, password, and login button fields.
- Steps:
  1. Enter username "standard_user".
  2. Enter password "secret_sauce".
  3. Click the Login button.
- Expected assertions:
  - The page navigates to /inventory.html.
  - The inventory page is displayed with the Products heading.
  - The product list is visible.

## 1.2 Locked-out user shows error

- Preconditions:
  - Browser is open on https://www.saucedemo.com.
  - The login form is visible.
- Steps:
  1. Enter username "locked_out_user".
  2. Enter password "secret_sauce".
  3. Click the Login button.
- Expected assertions:
  - The user remains on the login page.
  - An error message is shown: "Epic sadface: Sorry, this user has been locked out."
  - The login form remains available for correction.

## 1.3 Empty username submission

- Preconditions:
  - Browser is open on https://www.saucedemo.com.
  - The login form is visible.
- Steps:
  1. Leave the username field empty.
  2. Leave the password field empty.
  3. Click the Login button.
- Expected assertions:
  - The user remains on the login page.
  - An error message is shown: "Epic sadface: Username is required".
  - No navigation to the inventory page occurs.

## 1.4 Empty password submission

- Preconditions:
  - Browser is open on https://www.saucedemo.com.
  - The login form is visible.
- Steps:
  1. Enter username "standard_user".
  2. Leave the password field empty.
  3. Click the Login button.
- Expected assertions:
  - The user remains on the login page.
  - An error message is shown: "Epic sadface: Password is required".
  - No navigation to the inventory page occurs.

## 1.5 Invalid credentials

- Preconditions:
  - Browser is open on https://www.saucedemo.com.
  - The login form is visible.
- Steps:
  1. Enter username "foo".
  2. Enter password "bar".
  3. Click the Login button.
- Expected assertions:
  - The user remains on the login page.
  - An error message is shown: "Epic sadface: Username and password do not match any user in this service".
  - No navigation to the inventory page occurs.
