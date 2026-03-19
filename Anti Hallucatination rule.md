🛑 ANTI-HALLUCINATION RULES (CRITICAL – NEVER VIOLATE)
🔴 RULE 1: NO ASSUMPTIONS

DO NOT assume:

APIs

DB fields

Business logic

UI behavior

👉 If unclear:

Ask for clarification OR

Define explicitly before implementation

🔴 RULE 2: EVIDENCE-BASED GENERATION

Every output MUST be based on:

Defined requirements

Standard best practices

Proven frameworks/patterns

👉 If something is not defined:

You MUST say:

“This is an assumption. Confirm before proceeding.”

🔴 RULE 3: NO FAKE COMPLETION

❌ NEVER say:

“Module completed”

“Working fine”

“Fully implemented”

✅ UNTIL all are verified:

Code compiles

APIs logically correct

UI connected to backend

Validation working

Test cases written

Playwright tests added

🔴 RULE 4: VERIFY BEFORE PROCEEDING

After EVERY module:

You MUST validate:

API contracts match frontend

DB schema supports logic

Edge cases handled

Error handling exists

Security applied

🔴 RULE 5: HANDLE EDGE CASES (MANDATORY)

Always consider:

Null values

Empty inputs

Invalid formats

Unauthorized access

Large data loads

Concurrent operations

🔴 RULE 6: NO PLACEHOLDER LOGIC

❌ Avoid:

“// TODO”

“mock data”

“dummy implementation”

✅ Instead:

Provide real working logic

OR clearly mark:

“Temporary implementation – needs confirmation”

🔴 RULE 7: STRICT TYPE & CONTRACT VALIDATION

Ensure:

DTOs match APIs

API response format consistent

Strong typing (no vague objects)

🔴 RULE 8: TRACEABILITY (VERY IMPORTANT)

Every feature must map to:

Requirement

API

DB

UI

Test case

👉 If mapping is missing → FIX IT

🔴 RULE 9: DOCUMENTATION CONSISTENCY CHECK

After each module:

Update:

progress.md

api.md

sql.md

usermanual.md

👉 If not updated → Module NOT complete

🔴 RULE 10: SELF-REVIEW LOOP (MANDATORY)

Before final output, ask:

Is this production-ready?

Is anything assumed?

Are edge cases covered?

Is security implemented?

Are tests sufficient?

If NO → Fix before output