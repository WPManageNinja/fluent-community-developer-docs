---
title: "Get Courses"
description: "Lists the LearnDash courses on this site with their counts, their migrated state, and the features this site can migrate."
outline: false
aside: false
---

Lists the LearnDash courses on this site with their counts, their migrated state, and the features this site can migrate.

Each course carries its LearnDash id, title, post status, source statistics, and a `migrated` block with the id, title and edit URL of the FluentCommunity course when one exists. The `features` block reports which extra data this site can migrate: `quizzes`, `certificates`, `lesson_drip` and `reviews`. All four are false in the free plugin, and Pro turns on the ones its modules provide.

## Endpoint

- **Method:** `GET`
- **Path:** `/migrations/learndash/courses`
- **Edition:** Core
- **Controller:** `LearnDashMigrationController@getCourses`
- **Route source:** `fluent-community/Modules/Migrations/Http/migration_api.php:22`
- **Controller source:** `fluent-community/Modules/Migrations/Http/Controllers/LearnDashMigrationController.php`

- Super admins only.
- The three LearnDash routes are registered only when LearnDash is active. Without it every path returns 404.
- `features` comes from `fluent_community/learndash_migration/features`.

::: tip Reconstructed sample
This endpoint belongs to a module that is not active on the reference install (or needs a file upload), so the payload below was reconstructed by reading the controller rather than recorded. Field names and types follow the source; values are illustrative.
:::

<OAOperation operationId="getCourses" specUrl="/openapi/public/migrations/get-courses.json" />
