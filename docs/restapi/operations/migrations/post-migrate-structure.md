---
title: "Post Migrate Structure"
description: "Migrates one LearnDash course, its sections and its lessons, and returns what the run created and what it left out."
outline: false
aside: false
---

Migrates one LearnDash course, its sections and its lessons, and returns what the run created and what it left out.

Call this once per course, before the students. The run is idempotent: it matches what it already migrated instead of duplicating it, so a rerun is safe. Send `options` as the switches the admin screen offers; every value is sanitised as text and a non-scalar is dropped. The response carries the destination `course` (id, title, edit URL), a `done` flag, the `created` counts for the course, the sections and the lessons, and `skipped` as a list of `{reason, count}`.

## Endpoint

- **Method:** `POST`
- **Path:** `/migrations/learndash/courses/{id}/structure`
- **Edition:** Core
- **Controller:** `LearnDashMigrationController@migrateStructure`
- **Route source:** `fluent-community/Modules/Migrations/Http/migration_api.php:23`
- **Controller source:** `fluent-community/Modules/Migrations/Http/Controllers/LearnDashMigrationController.php`

- Super admins only.
- A LearnDash course id that matches nothing returns an error with the message `The LearnDash course was not found.`
- The run fires `fluent_community/learndash_migration/structure_migrated` on a first run and on a rerun.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="postMigrateStructure" specUrl="/openapi/public/migrations/post-migrate-structure.json" />
