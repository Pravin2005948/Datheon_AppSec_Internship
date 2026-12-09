# Task 1 – IDOR Vulnerability Demonstration

## Objective
Demonstrate an Insecure Direct Object Reference (IDOR) vulnerability using a local API and synthetic student records.

## Environment
- Node.js
- Express.js
- Localhost: `127.0.0.1:3002`
- Synthetic student records only

## Test Results

| Test | Result |
|---|---|
| Access student 101 | HTTP 200 – Success |
| Access student 102 without ownership verification | HTTP 200 – Success |

## Vulnerability
The API allows a requester to access different student records by changing the ID in the URL. It does not verify authentication or record ownership.

## Impact
In a real application, this type of weakness could expose another user's private information.

## Evidence
See `IDOR_Test_Evidence.png`.

## Remediation
- Require authentication.
- Verify that the logged-in user owns the requested record.
- Return HTTP 403 when access is not authorized.
- Avoid exposing sensitive information.

## Scope and Disclaimer
This is a controlled local demonstration using fake student records. No external website or real user data was tested. This is not a confirmed real-world vulnerability.

## Secure API Testing

A secure version was created in `secure-server.js`.

### Security Test Results

| Test | HTTP Status | Result |
|---|---:|---|
| Student 101 accesses own record | 200 | Allowed |
| Student 101 accesses Student 102 | 403 | Blocked |
| Request without identity header | 401 | Blocked |

### Remediation Implemented
- Added authentication middleware.
- Added an ownership check.
- Blocked unauthorized record access.

### Secure Evidence
- `Secure_IDOR_Test_Evidence.png`

### Important Limitation
The custom `x-demo-user` header is only a local demonstration, not real authentication. A production application must verify a trusted session or signed token and derive the user identity from it.
