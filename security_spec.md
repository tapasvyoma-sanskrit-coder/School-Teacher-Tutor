# Security Specification — Phase 0: Payload-First Security TDD

## 1. Data Invariants
1. **User Profile Ownership & Role Integrity (`/users/{userId}`)**:
   - A user document can only be created when `request.auth != null`, `request.auth.token.email_verified == true`, `request.auth.uid == userId`, `incoming().uid == request.auth.uid`, `incoming().email == request.auth.token.email`, and `incoming().role == 'user'`.
   - Client writes can never assign `'admin'` or any non-`'user'` role, and `uid`, `email`, `role`, and `createdAt` are immutable after creation.
   - Because `/users/{userId}` contains PII (`email`), `get` is restricted to `owner || isAdmin()` and `list` is restricted strictly to `isAdmin()`.
2. **Feedback & Correction Integrity (`/feedback/{feedbackId}`)**:
   - Can only be created by an authenticated, email-verified user with `incoming().authorUid == request.auth.uid`, `incoming().authorEmail == request.auth.token.email`, `incoming().status == 'open'`, `incoming().adminNote == ''`, and server timestamps (`request.time`).
   - Non-admin users can only `get` or `list` documents where `resource.data.authorUid == request.auth.uid`.
   - Terminal State Locking: Once `existing().status` becomes `'reviewed'` or `'resolved'`, the author can no longer edit or delete the submission; only `isAdmin()` (`tapas.vyoma@gmail.com` with `email_verified == true`) can change `status` or write `adminNote`.
3. **Admin Bootstrap Security**:
   - Admin checks require `request.auth != null && request.auth.token.email_verified == true && (request.auth.token.email == 'tapas.vyoma@gmail.com' || exists(/databases/$(database)/documents/admins/$(request.auth.uid)))`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Self-Assigned Admin Role on Registration**: Create `/users/{uid}` with `{ ..., "role": "admin" }`.
2. **Shadow / Ghost Field Injection on User Create**: Create `/users/{uid}` with extra field `{ ..., "isSuperAdmin": true }`.
3. **Email Spoofing on User Create**: Create `/users/{uid}` with `email: "tapas.vyoma@gmail.com"` while `request.auth.token.email` is `"attacker@example.com"`.
4. **Unverified Email Admin Spoof**: Attempt admin list on `/users` with `email: "tapas.vyoma@gmail.com"` and `email_verified: false`.
5. **Cross-User Profile Read (PII Leak)**: Non-admin user requests `get /users/{otherUid}` or `list /users`.
6. **Privilege Escalation via Profile Update**: Existing user updates `/users/{uid}` changing `role` or `email` or `createdAt`.
7. **ID Poisoning**: Attempt create/get on `/feedback/{150-char-invalid-id}` or `/users/{bad$id}`.
8. **Fake Author UID on Feedback**: Create `/feedback/{id}` with `authorUid: "someone_else"` != `request.auth.uid`.
9. **Pre-Approved Status on Feedback Create**: Create `/feedback/{id}` with `status: "resolved"` and `adminNote: "Approved"`.
10. **Client Timestamp Forgery**: Create `/feedback/{id}` or `/users/{uid}` with `createdAt` != `request.time`.
11. **Terminal State Bypass**: Feedback author updates `/feedback/{id}` after `existing().status == "reviewed"` or attempts to change `status` / `adminNote`.
12. **Blanket Feedback List Scraping**: Non-admin executes unfiltered `list /feedback` query without `authorUid == request.auth.uid`.
