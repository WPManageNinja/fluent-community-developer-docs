---
title: "Migrations Actions"
description: "Migrations action hooks for FluentCommunity."
---

# Migrations Actions

4 unique action hooks currently map to this category, across 4 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/learndash_migration/structure_migrated`](#fluent-community-learndash-migration-structure-migrated) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:210` |
| [`fluent_community/learndash_migration/student_migrated`](#fluent-community-learndash-migration-student-migrated) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:702` |
| [`fluent_community/migration/after_delete_current_data`](#fluent-community-migration-after-delete-current-data) | Core | 1 | `fluent-community/Modules/Migrations/Helpers/BPMigratorHelper.php:674` |
| [`fluent_community/migration/before_delete_current_data`](#fluent-community-migration-before-delete-current-data) | Core | 1 | `fluent-community/Modules/Migrations/Helpers/BPMigratorHelper.php:646` |

<a id="fluent-community-learndash-migration-structure-migrated"></a>

## `fluent_community/learndash_migration/structure_migrated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after the structure of a LearnDash course is migrated, on a first run and on a rerun.

`$map` holds the IDs of what was created or matched: `course`, `sections` and `items`. `$options` holds the switches the admin sent, so a listener can see which features the run asked for. Pro sets up the course certificate here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `Course` | — |
| 2 | `$ldCourseId` | `int` | — |
| 3 | `$map` | `array` | course, sections, items |
| 4 | `$options` | `array` | from the admin screen |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:210` | `$course` (Course)<br>`$ldCourseId` (int)<br>`$map` (mixed)<br>`$options` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/learndash_migration/structure_migrated', function ($course, $ldCourseId, $map, $options) {
    // Your code here, with $course, $ldCourseId and $map and the rest...
}, 10, 4);
```

**Related:** [`fluent_community/learndash_migration/student_migrated`](#fluent-community-learndash-migration-student-migrated) · [`fluent_community/learndash_migration/features`](/hooks/filters/migrations#fluent-community-learndash-migration-features)

<a id="fluent-community-learndash-migration-student-migrated"></a>

## `fluent_community/learndash_migration/student_migrated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after one student's enrolment and progress are migrated, on a first run and on a rerun.

The action fires once per student, inside a time-limited batch, so keep the listener cheap. `$completedAt` is a Unix timestamp, or `0` when the student has not completed the course. Pro copies the quiz results and issues the certificate here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `Course` | — |
| 2 | `$userId` | `int` | — |
| 3 | `$ldCourseId` | `int` | — |
| 4 | `$map` | `array` | course, sections, items |
| 5 | `$completedAt` | `int` | unix timestamp, 0 when not completed |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:702` | `$course` (Course)<br>`$userId` (int)<br>`$ldCourseId` (int)<br>`$map` (mixed)<br>`$completedAt` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/learndash_migration/student_migrated', function ($course, $userId, $ldCourseId, $map, $completedAt) {
    // Your code here, with $course, $userId and $ldCourseId and the rest...
}, 10, 5);
```

**Related:** [`fluent_community/learndash_migration/structure_migrated`](#fluent-community-learndash-migration-structure-migrated) · [`fluent_community/learndash_migration/reviews`](/hooks/filters/migrations#fluent-community-learndash-migration-reviews)

<a id="fluent-community-migration-after-delete-current-data"></a>

## `fluent_community/migration/after_delete_current_data`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/Helpers/BPMigratorHelper.php:674` | `$auditContext` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/migration/after_delete_current_data', function ($auditContext) {
    // Your code here, with $auditContext...
}, 10, 1);
```

<a id="fluent-community-migration-before-delete-current-data"></a>

## `fluent_community/migration/before_delete_current_data`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/Helpers/BPMigratorHelper.php:646` | `$auditContext` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/migration/before_delete_current_data', function ($auditContext) {
    // Your code here, with $auditContext...
}, 10, 1);
```

