# Bugs, Mistakes & Improvements

---

## Critical Bugs (will break at runtime)

### 1. `authMiddleware.js` — `jwt` and `JWT_SECRETE` not imported
`jwt` is used on line 9 and `JWT_SECRETE` on the same line, but neither is imported.
Will crash with `ReferenceError` the moment any protected route is hit.

**Fix:**
```js
import jwt from "jsonwebtoken"
const JWT_SECRETE = process.env.JWT_SECRETE
```

---

### 2. `authMiddleware.js` — `jwt.decode` used instead of `jwt.verify`
`jwt.decode` does NOT check the token signature. Any token, including a forged one, will pass.
This is a security hole — anyone can craft a fake token and access protected routes.

**Fix:**
```js
const isverifed = jwt.verify(token, JWT_SECRETE)
```

---

### 3. `dashboardController.js` — No response sent
The `dashboard` function logs `req.user` but never calls `res.json()` or `res.send()`.
Every request to `GET /api/dashboard` will hang indefinitely until timeout.

**Fix:** Add a response:
```js
res.status(200).json({ status: "success", user: req.user })
```

---

### 4. `dashboardRoute.js` — Route not mounted in `app.js`
The dashboard route file exists and is complete, but it is never registered in `app.js` with `app.use()`.
The endpoint `GET /api/dashboard` is completely unreachable.

**Fix:** Add to `app.js`:
```js
import dashboardRoute from "./routes/dashboardRoute.js"
app.use("/api/dashboard", dashboardRoute)
```

---

### 5. `authController.js` — `hashPassword` not awaited
`hashPassword` is an `async` function, but it is called without `await` on line 21.
`generatePass` will be a pending `Promise`, not the actual hash. If user creation is uncommented, the password stored in DB will be wrong.

**Fix:**
```js
const generatePass = await hashPassword(password)
```

---

## Incomplete / Broken Logic

### 6. `authController.js` — User is never saved to the database
The `User.create(...)` call is commented out. An OTP is "sent" but the user never actually exists in the DB.
Registration cannot be completed.

**Fix:** Uncomment and wire in after OTP verification flow is ready.

---

### 7. `otpController.js` — OTP is only logged, never stored
`createOtp()` generates an OTP and `console.log`s it, but never saves it to the `Otp` model.
Without persistence, OTP verification is impossible — there is nothing to verify against.

**Fix:** Save to DB using the existing `otpModel.js`:
```js
import Otp from "../models/otpModel.js"

export const createOtp = async (email) => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000) // 5 minutes
    await Otp.create({ email, otp: generatedOtp, expiresAt })
    return generatedOtp
}
```

---

### 8. `mailWorker.js` — Worker doesn't send emails
The BullMQ worker receives jobs and logs them but never calls `sendMail` from `nodemalier.js`.
The entire mail queue infrastructure is wired up but does nothing useful.

**Fix:** Call `sendMail` inside the worker:
```js
import { sendMail } from "../utils/nodemalier.js"

const worker = new Worker("mailQueue", async (job) => {
    await sendMail(job.data.email, job.data.otp)
}, { connection })
```

---

### 9. `authController.js` — `type` field ignored, schema uses `role`
The request body destructures `type`, but the `userModel` schema field is `role`.
Whatever is passed as `type` is silently discarded and the user always gets `role: "customer"` (default).

**Fix:** Either rename the body field to `role`, or map it: `role: type`.

---

### 10. `authController.js` — `createOtp()` not awaited
When `createOtp` is updated to be `async` (to save to DB), it must be awaited.
Currently called as `createOtp()` with no `await` — errors inside it will be silently swallowed.

**Fix:**
```js
await createOtp(email)
```

---

## Wrong HTTP Status Codes

### 11. `authController.js` — 500 used for "user already exists"
HTTP 500 means server error. A duplicate user registration is a client error.

**Fix:** Use `409 Conflict`:
```js
res.status(409).json({ status: "failed", message: "User already exists" })
```

---

## Minor Mistakes

### 12. `otpModel.js` — `trim: true` on a Number field
`trim` is a String validator and has no effect on `Number` type. Mongoose silently ignores it.

**Fix:** Remove `trim: true` from the `otp` field, or change `otp` type to `String`.

---

### 13. `server.js` — Hardcoded port number in log
```js
console.log("you are running on port 3000")
```
If `PORT` in `.env` is changed, the log will still say 3000.

**Fix:**
```js
console.log(`you are running on port ${port}`)
```

---

### 14. `nodemalier.js` — Typo in filename
File is named `nodemalier.js` instead of `nodemailer.js`.

---

### 15. `nodemalier.js` — Error swallowed in catch block
```js
catch { console.log("mail not sent") }
```
The actual error is never logged, making debugging impossible.

**Fix:**
```js
catch (error) { console.log("mail not sent", error.message) }
```

---

### 16. `authController.js` — Typo in error message
`"user already exits"` should be `"user already exists"`.

---

### 17. `db.js` — Mixed async patterns (try/catch wrapping .then/.catch)
The outer `try/catch` will never catch a rejected Promise from `mongoose.connect()` because the rejection is already handled by `.catch()`. The `try/catch` is misleading and redundant.

**Fix:** Use async/await consistently:
```js
const connectToDb = async () => {
    try {
        await mongoose.connect(database)
        console.log("DB connected")
    } catch (error) {
        console.log("DB connection failed:", error.message)
        process.exit(1)
    }
}
```

---

## Summary Table

| # | File | Severity | Issue |
|---|------|----------|-------|
| 1 | authMiddleware.js | Critical | `jwt` and `JWT_SECRETE` not imported |
| 2 | authMiddleware.js | Critical | `jwt.decode` used instead of `jwt.verify` |
| 3 | dashboardController.js | Critical | No response sent — requests hang |
| 4 | app.js | Critical | Dashboard route never mounted |
| 5 | authController.js | Critical | `hashPassword` not awaited |
| 6 | authController.js | High | User never saved to DB |
| 7 | otpController.js | High | OTP never stored — verification impossible |
| 8 | mailWorker.js | High | Worker doesn't call `sendMail` |
| 9 | authController.js | Medium | `type` field ignored, schema uses `role` |
| 10 | authController.js | Medium | `createOtp()` not awaited |
| 11 | authController.js | Low | Wrong 500 status for duplicate user |
| 12 | otpModel.js | Low | `trim` on Number field |
| 13 | server.js | Low | Hardcoded port in log |
| 14 | utils/ | Low | Typo in filename `nodemalier.js` |
| 15 | nodemalier.js | Low | Error swallowed in catch |
| 16 | authController.js | Low | Typo "exits" → "exists" |
| 17 | db.js | Low | Mixed async patterns |
