# Task 2 – BOLA Remediation

## Project Overview
This project demonstrates how to prevent Broken Object Level Authorization (BOLA) using JWT authentication and user-level authorization.

## Technologies Used
- Node.js
- Express.js
- JSON Web Token (JWT)
- PowerShell

## Implementation
1. Created a login endpoint to generate a JWT.
2. Used JWT verification to authenticate API requests.
3. Checked whether the authenticated user owns the requested student record.
4. Returned HTTP 403 when a user tries to access another user's record.

## Test Results

| Test | Expected Result |
|---|---|
| Access without a token | HTTP 401 |
| Access own student record | HTTP 200 |
| Access another user's record | HTTP 403 |

## Important Note
This is a local educational demonstration using synthetic student data. The login route is simplified and is not production-ready. A real application must validate credentials and securely manage JWT secrets.

## Conclusion
Object-level authorization checks help prevent unauthorized access to other users' data.