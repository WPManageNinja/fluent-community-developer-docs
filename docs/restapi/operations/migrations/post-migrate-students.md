---
title: "Post Migrate Students"
description: "Migrates one time-boxed batch of the course students and returns the progress the next call needs."
outline: false
aside: false
---

Migrates one time-boxed batch of the course students and returns the progress the next call needs.

Migrate the structure first, or the call returns an error. Send `after_user_id` from the previous response's `next_user_id` to continue; send nothing, or `0`, to start. The first batch reads the whole roster and caches it, and the later batches reuse that cache. The response carries `total`, `processed`, `enrolled`, `lessons_completed`, `courses_completed`, `next_user_id`, `remaining`, `done`, plus `reviews` and `skipped`. Poll it until `done` is true.

## Endpoint

- **Method:** `POST`
- **Path:** `/migrations/learndash/courses/{id}/students`
- **Edition:** Core
- **Controller:** `LearnDashMigrationController@migrateStudents`
- **Route source:** `fluent-community/Modules/Migrations/Http/migration_api.php:24`
- **Controller source:** `fluent-community/Modules/Migrations/Http/Controllers/LearnDashMigrationController.php`

- Super admins only.
- The batch stops when it approaches the server maximum run time, so `processed` differs between calls.
- When a reviews listener is active, the batch that finishes the last student reports `done: false` on purpose. The next call migrates the reviews with the full time limit and reports `done: true`.
- Each student fires `fluent_community/learndash_migration/student_migrated`, on a first run and on a rerun.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postMigrateStudents" specUrl="/openapi/public/migrations/post-migrate-students.json" />
