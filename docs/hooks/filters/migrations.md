---
title: "Migrations Filters"
description: "Migrations filter hooks for FluentCommunity."
---

# Migrations Filters

5 unique filter hooks currently map to this category, across 5 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/learndash_migration/create_quiz`](#fluent-community-learndash-migration-create-quiz) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:387` |
| [`fluent_community/learndash_migration/features`](#fluent-community-learndash-migration-features) | Core | 1 | `fluent-community/Modules/Migrations/Http/Controllers/LearnDashMigrationController.php:45` |
| [`fluent_community/learndash_migration/lesson_drip`](#fluent-community-learndash-migration-lesson-drip) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:310` |
| [`fluent_community/learndash_migration/reviews`](#fluent-community-learndash-migration-reviews) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:514` |
| [`fluent_community/learndash_migration/skipped`](#fluent-community-learndash-migration-skipped) | Core | 1 | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:188` |

<a id="fluent-community-learndash-migration-create-quiz"></a>

## `fluent_community/learndash_migration/create_quiz`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Creates the quiz lesson for a migrated LearnDash quiz.

Core finds the LearnDash quizzes of a course but builds no quiz itself, so the value starts as `null` and the lesson is skipped. Pro's Quiz module returns a `CourseLesson`, or a `WP_Error` when it cannot map the questions. The filter runs once per quiz, inside the structure run, with the destination course and section already created.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `CourseLesson&#124;\WP_Error&#124;null` | — |
| 2 | `$course` | `Course` | — |
| 3 | `$section` | `CourseTopic` | — |
| 4 | `$quiz` | `\WP_Post` | the sfwd-quiz post |
| 5 | `$ldCourseId` | `int` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:387` | `null` (mixed)<br>`$course` (Course)<br>`$section` (mixed)<br>`$quiz` (mixed)<br>`$ldCourseId` (int) |

### Example

```php
add_filter('fluent_community/learndash_migration/create_quiz', function ($lesson, $course, $section, $quiz, $ldCourseId) {
    return $lesson;
}, 10, 5);
```

**Related:** [`fluent_community/learndash_migration/skipped`](#fluent-community-learndash-migration-skipped) · [`fluent_community/learndash_migration/features`](#fluent-community-learndash-migration-features)

<a id="fluent-community-learndash-migration-features"></a>

## `fluent_community/learndash_migration/features`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Reports which LearnDash data this site can migrate beyond courses, lessons and students.

The admin screen reads this list and shows one switch per feature. The four flags are `quizzes`, `certificates`, `lesson_drip` and `reviews`, and they are all `false` in the free plugin. Pro turns on the ones its own modules provide and adds `certificate_templates` as a list of `{id, title}` for the template picker. A flag you turn on here must also be acted on in the matching migration filter, or the switch does nothing.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$features` | `array` | quizzes, certificates, lesson_drip, reviews (bool); certificate_templates [{id, title}] |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/Http/Controllers/LearnDashMigrationController.php:45` | `array (4 keys: quizzes, certificates, lesson_drip, …)` (array) |

### Example

```php
add_filter('fluent_community/learndash_migration/features', function ($features) {
    return $features;
}, 10, 1);
```

**Related:** [`fluent_community/learndash_migration/create_quiz`](#fluent-community-learndash-migration-create-quiz) · [`fluent_community/learndash_migration/reviews`](#fluent-community-learndash-migration-reviews)

<a id="fluent-community-learndash-migration-lesson-drip"></a>

## `fluent_community/learndash_migration/lesson_drip`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Stores the drip date of a migrated lesson.

Core reads the LearnDash drip value but stores nothing, so the value starts as `false`. Return `true` when you store it. The `$drip` array carries `days` for a structured course and `date` (site-local `Y-m-d H:i:s`) for a scheduled one. Pro's LessonDrip module writes it into the lesson meta.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$set` | `bool` | — |
| 2 | `$lesson` | `CourseLesson` | — |
| 3 | `$drip` | `array` | [ 'days' => int ] for a structured course, [ 'date' => site-local Y-m-d H:i:s ] for a scheduled one |
| 4 | `$course` | `Course` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:310` | `false` (bool)<br>`$lesson` (CourseLesson)<br>`$drip` (mixed)<br>`$course` (Course) |

### Example

```php
add_filter('fluent_community/learndash_migration/lesson_drip', function ($set, $lesson, $drip, $course) {
    return $set;
}, 10, 4);
```

**Related:** [`fluent_community/lesson/patch_meta`](/hooks/filters/courses#fluent-community-lesson-patch-meta)

<a id="fluent-community-learndash-migration-reviews"></a>

## `fluent_community/learndash_migration/reviews`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Copies the reviews of a migrated LearnDash course.

The value starts as `[ 'added' => 0, 'skipped' => [] ]`, and a listener returns the same shape with its own numbers. Pro copies the reviews into its course reviews when the course reviews feature is on. The reviews run in a batch of their own, after the last student, so they get the full time limit of one request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reviews` | `array` | added (int), skipped [reason => count] |
| 2 | `$course` | `Course` | — |
| 3 | `$ldCourseId` | `int` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:514` | `[ 'added' => 0, 'skipped' => [] ]` (array)<br>`$course` (Course)<br>`$ldCourseId` (int) |

### Example

```php
add_filter('fluent_community/learndash_migration/reviews', function ($reviews, $course, $ldCourseId) {
    return $reviews;
}, 10, 3);
```

**Related:** [`fluent_community/learndash_migration/student_migrated`](/hooks/actions/migrations#fluent-community-learndash-migration-student-migrated)

<a id="fluent-community-learndash-migration-skipped"></a>

## `fluent_community/learndash_migration/skipped`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds to the report of what one migration run left out, as reason to count.

Core counts the lessons and the topics it could not migrate. A listener adds its own reasons, for example the quiz question types that have no match in FluentCommunity. The counts reach the admin screen and are shown next to the course. The filter runs once per structure run.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$skipped` | `array` | — |
| 2 | `$ldCourseId` | `int` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Migrations/LearnDash/LearnDashMigrator.php:188` | `$skipped` (mixed)<br>`$ldCourseId` (int) |

### Example

```php
add_filter('fluent_community/learndash_migration/skipped', function ($skipped, $ldCourseId) {
    return $skipped;
}, 10, 2);
```

**Related:** [`fluent_community/learndash_migration/create_quiz`](#fluent-community-learndash-migration-create-quiz)

