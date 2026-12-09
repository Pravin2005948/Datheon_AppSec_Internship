# Task 1 – Black-Box Reconnaissance & URL Parameter Fuzzing (IDOR Discovery)

## 1. Objective
The objective is to understand how Insecure Direct Object Reference (IDOR) and Broken Object Level Authorization (BOLA) vulnerabilities can occur when applications do not properly verify access to requested resources.

## 2. Tools Used
- Windows PowerShell
- Node.js
- Express.js
- JWT
- Visual Studio Code

## 3. Testing Environment
Testing was performed against a local educational API using synthetic student records.

Base URL: `http://127.0.0.1:3001`

Test accounts:
- User ID 101 – Test Student A
- User ID 102 – Another synthetic user

No external website or real user data was tested.

## 4. Test Cases

| Test | Result |
|---|---|
| Generate JWT for user 101 | Successful |
| Access user 101's own record | HTTP 200 |
| Access user 102's record using user 101's token | HTTP 403 – Access denied |

## 5. Observations
The local API allowed user 101 to access their own record and denied access to user 102's record.

This demonstrates the importance of checking ownership at the object level.

## 6. Security Finding
The local demonstration showed that object-level authorization checks can prevent unauthorized access.

No real-world IDOR vulnerability or personal information exposure was confirmed.

## 7. CVSS 3.1 Assessment
Not scored. There is no verified real-world vulnerability to assess.

## 8. Evidence
The related API test screenshots are stored in:

`Task2_BOLA_Remediation/Evidence/`

- `Task2_Unauthorized_Access_Test.png`
- `Task2_Own_Record_Test.png`

## 9. Conclusion
Object-level authorization is important for preventing IDOR and BOLA vulnerabilities. Applications should verify that authenticated users are permitted to access each requested resource.

## 10. Disclaimer
This was a local educational demonstration using synthetic data. It was not a penetration test of a public application.