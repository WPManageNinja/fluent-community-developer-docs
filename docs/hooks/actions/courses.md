---
title: "Courses Actions"
description: "Courses action hooks for FluentCommunity."
---

# Courses Actions

44 unique action hooks currently map to this category, across 65 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/course`](#fluent-community-course) | Core | 2 | `fluent-community/app/Http/Controllers/ProfileController.php:764` |
| [`fluent_community/course_review/created`](#fluent-community-course-review-created) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Services/CourseReviewService.php:321` |
| [`fluent_community/course_review/deleted`](#fluent-community-course-review-deleted) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/CourseReviewService.php:644` |
| [`fluent_community/course_review/replied`](#fluent-community-course-review-replied) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/CourseReviewService.php:566` |
| [`fluent_community/course_review/updated`](#fluent-community-course-review-updated) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Services/CourseReviewService.php:321` |
| [`fluent_community/course/{courseType}/unschedule_notification`](#fluent-community-course-courseType-unschedule-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:125` |
| [`fluent_community/course/{prevType}/unschedule_notification`](#fluent-community-course-prevType-unschedule-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:115` |
| [`fluent_community/course/before_create`](#fluent-community-course-before-create) | Core | 2 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:149` |
| [`fluent_community/course/before_delete`](#fluent-community-course-before-delete) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:438` |
| [`fluent_community/course/before_progress_reset`](#fluent-community-course-before-progress-reset) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:684` |
| [`fluent_community/course/completed`](#fluent-community-course-completed) | Core | 2 | `fluent-community/Modules/Course/Services/CourseHelper.php:660` |
| [`fluent_community/course/created`](#fluent-community-course-created) | Core | 2 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:184` |
| [`fluent_community/course/deleted`](#fluent-community-course-deleted) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:471` |
| [`fluent_community/course/enrolled`](#fluent-community-course-enrolled) | Core | 3 | `fluent-community/app/Services/Helper.php:2495` |
| [`fluent_community/course/enrollment_scheduled`](#fluent-community-course-enrollment-scheduled) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:126` |
| [`fluent_community/course/lesson_completed`](#fluent-community-course-lesson-completed) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:593` |
| [`fluent_community/course/lesson_marked_incomplete`](#fluent-community-course-lesson-marked-incomplete) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:572` |
| [`fluent_community/course/progress_reset`](#fluent-community-course-progress-reset) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:705` |
| [`fluent_community/course/published`](#fluent-community-course-published) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:354` |
| [`fluent_community/course/scheduled_enrollment_removed`](#fluent-community-course-scheduled-enrollment-removed) | Core | 1 | `fluent-community/app/Services/Helper.php:2564` |
| [`fluent_community/course/scheduled/init_notification`](#fluent-community-course-scheduled-init-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:228` |
| [`fluent_community/course/scheduled/send_notification_async`](#fluent-community-course-scheduled-send-notification-async) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:186` |
| [`fluent_community/course/scheduled/unschedule_notification`](#fluent-community-course-scheduled-unschedule-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:227` |
| [`fluent_community/course/structured/init_notification`](#fluent-community-course-structured-init-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:238` |
| [`fluent_community/course/structured/send_notification_async`](#fluent-community-course-structured-send-notification-async) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:154` |
| [`fluent_community/course/structured/unschedule_notification`](#fluent-community-course-structured-unschedule-notification) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:237` |
| [`fluent_community/course/student_left`](#fluent-community-course-student-left) | Core | 1 | `fluent-community/app/Services/Helper.php:2583` |
| [`fluent_community/course/topic_completed`](#fluent-community-course-topic-completed) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:610` |
| [`fluent_community/course/update_meta_settings_{metaProvider}`](#fluent-community-course-update-meta-settings-metaProvider) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:368` |
| [`fluent_community/course/updated`](#fluent-community-course-updated) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:352` |
| [`fluent_community/course/welcome_banner_updated`](#fluent-community-course-welcome-banner-updated) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:574` |
| [`fluent_community/lesson/additional_media_updated`](#fluent-community-lesson-additional-media-updated) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1226` |
| [`fluent_community/lesson/before_deleted`](#fluent-community-lesson-before-deleted) | Core | 3 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:457` |
| [`fluent_community/lesson/created`](#fluent-community-lesson-created) | Core | 4 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:422` |
| [`fluent_community/lesson/duplicated`](#fluent-community-lesson-duplicated) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1409` |
| [`fluent_community/lesson/published`](#fluent-community-lesson-published) | Core | 2 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1222` |
| [`fluent_community/lesson/updated`](#fluent-community-lesson-updated) | Core | 3 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:842` |
| [`fluent_community/lesson/video_watched`](#fluent-community-lesson-video-watched) | Core | 1 | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:158` |
| [`fluent_community/quiz/graded`](#fluent-community-quiz-graded) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:374` |
| [`fluent_community/quiz/submitted`](#fluent-community-quiz-submitted) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:276` |
| [`fluent_community/section/before_deleted`](#fluent-community-section-before-deleted) | Core | 2 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:454` |
| [`fluent_community/section/created`](#fluent-community-section-created) | Core | 3 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:412` |
| [`fluent_community/section/reactions_count_updated`](#fluent-community-section-reactions-count-updated) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:976` |
| [`fluent_community/section/scheduled_at_updated`](#fluent-community-section-scheduled-at-updated) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:973` |

<a id="fluent-community-course"></a>

## `fluent_community/course`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Passes each course by reference while a course list is prepared for the front end.

It fires through `do_action_ref_array()`, so a callback declared as `function (&$course)` can add or change properties in place. That is unusual for an action, and it is why this hook exists. It runs once per course in the course directory and in the profile Courses tab. By then the enrolment state, progress, cover photo fallback and section, lesson and student counts are set. Single-course responses take a different path and apply `fluent_community/course/processed` instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course, passed by reference. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:764` | `&$course` (Course) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:96` | `&$course` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course', function ($course) {
    // Your code here, with $course...
}, 10, 1);
```

**Related:** [`fluent_community/course/processed`](/hooks/filters/courses#fluent-community-course-processed) · [`fluent_community/courses_api_response`](/hooks/filters/courses#fluent-community-courses-api-response)

<a id="fluent-community-course-review-created"></a>

## `fluent_community/course_review/created`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires when a review becomes visible on a course for the first time.

It marks a review going live, which is not always when the student saves it. A review held by content moderation fires nothing at save time. This hook fires later, when a moderator approves it, so it can arrive long after the student wrote it. The row, its status and the course's recomputed rating summary are written by the time it runs. It fires outside the per-course lock. While the review feature is switched off site-wide, a moderator can still change a status, but this hook stays silent.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$review` | `\\FluentCommunityPro\\App\\Modules\\CourseReview\\Models\\CourseReview` | The review. Its rating is in `priority` and exposed as `rating`. |
| 2 | `$course` | `\\FluentCommunity\\Modules\\Course\\Model\\Course&#124;null` | The course, or `null` when it was deleted in the meantime. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:321` | `$review` (mixed)<br>`$course` (Course) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:757` | `$review` (mixed)<br>`Course::find($review->space_id)` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course_review/created', function ($review, $course) {
    // Your code here, with $review and $course...
}, 10, 2);
```

**Related:** [`fluent_community/course_review/updated`](#fluent-community-course-review-updated) · [`fluent_community/course_review/deleted`](#fluent-community-course-review-deleted)

<a id="fluent-community-course-review-deleted"></a>

## `fluent_community/course_review/deleted`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a review that was once visible is deleted.

By the time it runs, the row is gone, its moderation reports are gone and the course's rating summary is recomputed. The model can still be read in memory. A review that was never visible (held from the moment it was written) fires nothing. The arguments differ from the other two review hooks: there is no course argument. Read the course from the review's `space_id`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$review` | `\\FluentCommunityPro\\App\\Modules\\CourseReview\\Models\\CourseReview` | The deleted review, still readable in memory. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:644` | `$review` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course_review/deleted', function ($review) {
    // Your code here, with $review...
}, 10, 1);
```

**Related:** [`fluent_community/course_review/created`](#fluent-community-course-review-created) · [`fluent_community/member/content_purged`](/hooks/actions/members#fluent-community-member-content-purged)

<a id="fluent-community-course-review-replied"></a>

## `fluent_community/course_review/replied`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a course admin's reply to a review is saved for the first time.

A review holds one reply, so a second save edits that reply and this action does not fire again. The action fires after the course lock is released, so the reply row is written and readable. Deleting a reply fires nothing.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$review` | `\FluentCommunityPro\App\Modules\CourseReview\Models\CourseReview` | — |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:566` | `$review` (mixed)<br>`$course` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course_review/replied', function ($review, $course) {
    // Your code here, with $review and $course...
}, 10, 2);
```

**Related:** [`fluent_community/course_review/created`](#fluent-community-course-review-created) · [`fluent_community/course_review/updated`](#fluent-community-course-review-updated)

<a id="fluent-community-course-review-updated"></a>

## `fluent_community/course_review/updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires when a visible review is saved again, or when a review that was live before is approved again.

One student edit can produce no event or one, at an unknown time. An edit that content moderation holds fires nothing until a moderator approves it. Approving again a held or hidden review that was live before fires it, even when nothing changed. A text-only edit does not refresh the course's rating summary. A listener that reads the average after this hook may see the old value.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$review` | `\\FluentCommunityPro\\App\\Modules\\CourseReview\\Models\\CourseReview` | The saved review. |
| 2 | `$course` | `\\FluentCommunity\\Modules\\Course\\Model\\Course&#124;null` | The course, or `null` when it was deleted in the meantime. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:321` | `$review` (mixed)<br>`$course` (Course) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:757` | `$review` (mixed)<br>`Course::find($review->space_id)` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course_review/updated', function ($review, $course) {
    // Your code here, with $review and $course...
}, 10, 2);
```

**Related:** [`fluent_community/course_review/created`](#fluent-community-course-review-created)

<a id="fluent-community-course-courseType-unschedule-notification"></a>

## `fluent_community/course/{courseType}/unschedule_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Dynamic action that asks the drip-email scheduler to drop any pending email for a section.

The placeholder is the course type from `Course::getCourseType()`: `self_paced`, `scheduled` or `structured`. Only the `scheduled` and `structured` variants have listeners, so on a self-paced course nothing happens. Pro fires it when a section is about to be deleted and when a section email is turned off. A release-date or drip-offset change fires the concrete name as the first half of an unschedule-then-init pair. All of this is Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the section belongs to. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section whose email should be cancelled. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:125` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/{courseType}/unschedule_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/{prevType}/unschedule_notification`](#fluent-community-course-prevType-unschedule-notification) · [`fluent_community/course/scheduled/send_notification_async`](#fluent-community-course-scheduled-send-notification-async)

<a id="fluent-community-course-prevType-unschedule-notification"></a>

## `fluent_community/course/{prevType}/unschedule_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** The same unschedule action, fired with a course's previous type after the type changes.

When a course switches between self-paced, scheduled and structured, the pending emails belong to the old scheme. Pro walks every section whose `email_enabled` is not `no`, sets it to `no`, and fires the unschedule action. The placeholder holds the previous type, not the current one. The signature and listeners are the same as `fluent_community/course/{courseType}/unschedule_notification`, so one callback should handle both. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course whose type just changed. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | A section whose email was not off. It is already saved with `email_enabled` set to `no`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:115` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/{prevType}/unschedule_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/{courseType}/unschedule_notification`](#fluent-community-course-courseType-unschedule-notification) · [`fluent_community/course/updated`](#fluent-community-course-updated)

<a id="fluent-community-course-before-create"></a>

## `fluent_community/course/before_create`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires with the assembled course attributes just before a course row is written.

The two call sites behave differently. On the create endpoint, the array is what `Course::create()` receives next. On the duplicate endpoint, the array holds the source course's attributes with a new title, slug, `draft` status and `created_by`. The copy is then made with `replicate()`, so that array is for reading only. This is an action, so a callback cannot change the attributes on either path.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$courseData` | `array` | Course attributes on the create path: `parent_id`, `title`, `privacy`, `description`, `status`, `settings`, `serial` and, when one was built, `slug`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:149` | `$courseData` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:388` | `$courseData` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/before_create', function ($courseData) {
    // Your code here, with $courseData...
}, 10, 1);
```

**Related:** [`fluent_community/course/created`](#fluent-community-course-created)

<a id="fluent-community-course-before-delete"></a>

## `fluent_community/course/before_delete`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires before a course and everything attached to it are removed.

It is the last point at which the course's sections, lessons, comments, reactions and enrolments can all be read. The delete then runs in order. First, reactions and comments are deleted. Next, each section fires `fluent_community/section/before_deleted`, and each of its lessons fires `fluent_community/lesson/before_deleted`. Then the enrolments go, and last the course row.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:438` | `$course` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/before_delete', function ($course) {
    // Your code here, with $course...
}, 10, 1);
```

**Related:** [`fluent_community/course/deleted`](#fluent-community-course-deleted) · [`fluent_community/section/before_deleted`](#fluent-community-section-before-deleted)

<a id="fluent-community-course-before-progress-reset"></a>

## `fluent_community/course/before_progress_reset`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires before a student's progress in a course is wiped.

The completion rows and the course-completed record still exist here. Use this hook to record what the student had finished. It fires before the transaction opens, and it runs even if the reset then fails. In that case `fluent_community/course/progress_reset` does not follow.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course being reset. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:684` | `$course` (Course)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/before_progress_reset', function ($course, $userId) {
    // Your code here, with $course and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/progress_reset`](#fluent-community-course-progress-reset)

<a id="fluent-community-course-completed"></a>

## `fluent_community/course/completed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires when a student's progress in a course reaches 100 per cent.

The lesson-completion endpoint checks progress after each completion. The first time a student reaches 100 per cent, core writes a `course_completed` activity row and fires this hook. A second call site fires it again for a student who already completed the course. That happens when the lesson just completed has a `scheduled_at` later than the activity row's last update. A lesson gets `scheduled_at` when it is first published, for example through the lesson PATCH endpoint. So finishing a lesson published after the student's earlier completion fires the hook again. It is registered as a FluentCRM automation trigger.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The completed course. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:660` | `$course` (Course)<br>`$userId` (int) |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:672` | `$course` (Course)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/completed', function ($course, $userId) {
    // Your code here, with $course and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/lesson_completed`](#fluent-community-course-lesson-completed) · [`fluent_community/course/progress_reset`](#fluent-community-course-progress-reset)

<a id="fluent-community-course-created"></a>

## `fluent_community/course/created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after a new course is created or duplicated.

On the create path, the course's cover photo and logo uploads are claimed and its categories synced before it fires. On the duplicate path, the categories, sections, lessons and attached documents are already copied. A course created with status `published` does not also fire `fluent_community/course/published`. That hook only sees status changes made through the update endpoint.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The new course. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:184` | `$course` (Course) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:426` | `$newCourse` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/created', function ($course) {
    // Your code here, with $course...
}, 10, 1);
```

**Related:** [`fluent_community/course/before_create`](#fluent-community-course-before-create) · [`fluent_community/course/published`](#fluent-community-course-published)

<a id="fluent-community-course-deleted"></a>

## `fluent_community/course/deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a course row and its related records are deleted.

Only the integer ID remains, because the model is gone. Capture anything you need in `fluent_community/course/before_delete`. On this path a bulk delete removes the enrolment rows, so `fluent_community/course/student_left` does not fire for the students who lose access.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$courseId` | `int` | ID of the deleted course. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:471` | `$courseId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/deleted', function ($courseId) {
    // Your code here, with $courseId...
}, 10, 1);
```

**Related:** [`fluent_community/course/before_delete`](#fluent-community-course-before-delete)

<a id="fluent-community-course-enrolled"></a>

## `fluent_community/course/enrolled`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires when a user gets an active enrolment in a course.

It is the course version of `fluent_community/space/joined`; courses never fire the space hook. It fires for a new enrolment, for a reactivated inactive or scheduled row, and when a scheduled enrolment opens on its date. The handler loads the course as a `Course` model first, so course relations are available. All three paths pass the enrolment row as the fourth argument.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course that was joined. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |
| 3 | `$by` | `string` | How the enrolment came about: `self`, `by_admin`, `automation`, `scheduled`, or an integration key. When a scheduled enrolment opens, this is the source stored when it was scheduled. |
| 4 | `$created` | `\FluentCommunity\App\Models\SpaceUserPivot` | The enrolment row: newly created, reactivated, or opened from a schedule. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2495` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed)<br>`$exist` (mixed) |
| Core | `fluent-community/app/Services/Helper.php:2519` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed)<br>`$created` (mixed) |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:181` | `$course` (Course)<br>`(int) $enrollment->user_id` (int)<br>`$by` (mixed)<br>`$enrollment` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/enrolled', function ($course, $userId, $by, $created) {
    // Your code here, with $course, $userId and $by and the rest...
}, 10, 4);
```

**Related:** [`fluent_community/space/joined`](/hooks/actions/spaces#fluent-community-space-joined) · [`fluent_community/course/topic_completed`](#fluent-community-course-topic-completed)

<a id="fluent-community-course-enrollment-scheduled"></a>

## `fluent_community/course/enrollment_scheduled`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member gets a future start date for a course.

The enrolment row is written by the time this runs, with status `scheduled`. The member has no access yet: the course still reports them as not enrolled. `fluent_community/course/enrolled` fires later, when the date arrives. This hook never fires for a member who is already active in the course. It never fires for a date that has already passed: that case enrols the member at once and fires the enrolled hook instead. Access opens through an hourly sweep or on the member's own next visit. So the enrolled hook can fire some time after the start date, as late as the next hourly sweep.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$userId` | `int` | The member. |
| 3 | `$startsAt` | `string` | When access opens, in site time as `Y-m-d H:i:s`. |
| 4 | `$by` | `string` | What scheduled it. `by_admin` by default. |
| 5 | `$enrollment` | `\FluentCommunity\App\Models\SpaceUserPivot` | The scheduled enrolment row. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:126` | `$course` (Course)<br>`$userId` (int)<br>`$startsAt` (mixed)<br>`$by` (mixed)<br>`$existing` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/enrollment_scheduled', function ($course, $userId, $startsAt, $by, $enrollment) {
    // Your code here, with $course, $userId and $startsAt and the rest...
}, 10, 5);
```

**Related:** [`fluent_community/course/scheduled_enrollment_removed`](#fluent-community-course-scheduled-enrollment-removed) · [`fluent_community/course/enrolled`](#fluent-community-course-enrolled)

<a id="fluent-community-course-lesson-completed"></a>

## `fluent_community/course/lesson_completed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires the first time a student completes a lesson.

It is tied to creating the completion row, not to the act of marking complete. A student may complete a lesson, mark it incomplete and complete it again. Core then reuses the existing row and returns early. So the hook fires once per student per lesson while that row exists. Only a progress reset, which deletes the rows, makes it fire again. It is registered as a FluentCRM automation trigger.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The completed lesson. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:593` | `$lesson` (CourseLesson)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/lesson_completed', function ($lesson, $userId) {
    // Your code here, with $lesson and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/topic_completed`](#fluent-community-course-topic-completed) · [`fluent_community/course/lesson_marked_incomplete`](#fluent-community-course-lesson-marked-incomplete)

<a id="fluent-community-course-lesson-marked-incomplete"></a>

## `fluent_community/course/lesson_marked_incomplete`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a student marks a lesson incomplete and a completion row exists for it.

Core keeps the completion row and sets its `type` to `incomplete`; it does not delete the row. That is why completing the lesson again does not fire `fluent_community/course/lesson_completed`. Core listens here to clear the video-watched record. On a gated lesson, the student must then watch the video again before completing it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson marked incomplete. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:572` | `$lesson` (CourseLesson)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/lesson_marked_incomplete', function ($lesson, $userId) {
    // Your code here, with $lesson and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/lesson_completed`](#fluent-community-course-lesson-completed) · [`fluent_community/is_allowed_to_complete_lesson`](/hooks/filters/courses#fluent-community-is-allowed-to-complete-lesson)

<a id="fluent-community-course-progress-reset"></a>

## `fluent_community/course/progress_reset`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a student's lesson completions and course-completion record are deleted.

It fires only when the delete transaction succeeded. Both `completed` and `incomplete` completion rows are removed. The student starts from nothing, so `fluent_community/course/lesson_completed` fires again for lessons they had finished. Core listens here to clear the video-watched records for the whole course.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course that was reset. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:705` | `$course` (Course)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/progress_reset', function ($course, $userId) {
    // Your code here, with $course and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/before_progress_reset`](#fluent-community-course-before-progress-reset) · [`fluent_community/course/lesson_completed`](#fluent-community-course-lesson-completed)

<a id="fluent-community-course-published"></a>

## `fluent_community/course/published`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a course changes to published status through the admin editor.

It sits inside the dirty check and fires right after `fluent_community/course/updated` for the same save. It needs a change of status, so the previous status must be something other than `published`. Saving a course that is already published does not fire it. A course created with a published status never reaches it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The newly published course. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:354` | `$course` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/published', function ($course) {
    // Your code here, with $course...
}, 10, 1);
```

**Related:** [`fluent_community/course/updated`](#fluent-community-course-updated)

<a id="fluent-community-course-scheduled-enrollment-removed"></a>

## `fluent_community/course/scheduled_enrollment_removed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a scheduled course enrolment is cancelled before it opened.

The scheduled rows are already deleted when this runs. It takes the place of `fluent_community/course/student_left`, which does not fire here because the member was never active in the course. The two hooks never both fire for one removal.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The course. Type-hint `BaseSpace`: a caller that passed an ID produces a plain space model without the course relations. |
| 2 | `$userId` | `int` | The member whose scheduled enrolment was cancelled. |
| 3 | `$by` | `string` | What removed it. `self` by default. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2564` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/scheduled_enrollment_removed', function ($space, $userId, $by) {
    // Your code here, with $space, $userId and $by...
}, 10, 3);
```

**Related:** [`fluent_community/course/enrollment_scheduled`](#fluent-community-course-enrollment-scheduled)

<a id="fluent-community-course-scheduled-init-notification"></a>

## `fluent_community/course/scheduled/init_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when Pro arms the section email for a section of a scheduled-drip course.

Pro fires it in two cases. The first is when a section's email is turned on in a course whose `course_type` is `scheduled`. The second is when the section's release date changes while its email is on. In the second case the unschedule action fires first, then this one, so callbacks must be safe to run more than once. Pro's listener queues nothing when the release date has already passed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section whose email is being armed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:228` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/scheduled/init_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/scheduled/unschedule_notification`](#fluent-community-course-scheduled-unschedule-notification)

<a id="fluent-community-course-scheduled-send-notification-async"></a>

## `fluent_community/course/scheduled/send_notification_async`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Action Scheduler task that emails the section-release notice for a scheduled course.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Pro queues it in the `fluent-community` group for the section's release time, converted to UTC. Its only argument is the section ID, so there is one task per section. The handler sends to active students with an active profile, in batches of 100, and skips undeliverable addresses. It does nothing when the course is unpublished or the section email is off. It stores its position in the section's `last_send_user_id` meta. When it nears its run-time limit, it queues this same action again, so one release can run many times. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sectionId` | `int` | ID of the section being released. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:186` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:324` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/scheduled/send_notification_async', function ($sectionId) {
    // Your code here, with $sectionId...
}, 10, 1);
```

**Related:** [`fluent_community/course/structured/send_notification_async`](#fluent-community-course-structured-send-notification-async)

<a id="fluent-community-course-scheduled-unschedule-notification"></a>

## `fluent_community/course/scheduled/unschedule_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when Pro cancels the section email for a section of a scheduled-drip course.

It fires when the section email is turned off, when the section is deleted, and when the release date changes (right before the matching init). It also fires once per section when the course switches away from the scheduled type. In that case the handler has already set each section's `email_enabled` to `no`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section whose email is being cancelled. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:227` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/scheduled/unschedule_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/scheduled/init_notification`](#fluent-community-course-scheduled-init-notification)

<a id="fluent-community-course-structured-init-notification"></a>

## `fluent_community/course/structured/init_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when Pro arms the section email for a section of a structured course.

It is the structured version of the scheduled action. Structured courses release sections relative to each student's enrolment, so Pro queues one Action Scheduler job per enrolled student. Each job is keyed on the section ID and the user ID. Pro fires this action when the section email is turned on, and after the drip offset changes while the email is on. Release times that have already passed are skipped.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section whose email is being armed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:238` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/structured/init_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/structured/unschedule_notification`](#fluent-community-course-structured-unschedule-notification)

<a id="fluent-community-course-structured-send-notification-async"></a>

## `fluent_community/course/structured/send_notification_async`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Action Scheduler task that emails one student the release notice for a structured section.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Structured courses release sections relative to each student's enrolment, so this task is queued per student. The arguments are the section ID and the user ID. `as_unschedule_all_actions()` matches on that pair when an enrolment ends or the email is turned off. Pro queues tasks when a student enrols, when a section email is turned on, and when a drip offset changes. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sectionId` | `int` | ID of the section being released. |
| 2 | `$userId` | `int` | WordPress user ID of the enrolled student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:154` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:203` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/structured/send_notification_async', function ($sectionId, $userId) {
    // Your code here, with $sectionId and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/course/scheduled/send_notification_async`](#fluent-community-course-scheduled-send-notification-async) · [`fluent_community/course/enrolled`](#fluent-community-course-enrolled)

<a id="fluent-community-course-structured-unschedule-notification"></a>

## `fluent_community/course/structured/unschedule_notification`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when Pro cancels the section email for a section of a structured course.

It fires when the section email is turned off, when the section is deleted, and when the drip offset changes (right before the matching init). It also fires once per section when the course switches away from the structured type.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section whose email is being cancelled. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/CourseEmailNotificationHandler.php:237` | `$course` (Course)<br>`$section` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/structured/unschedule_notification', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/course/structured/init_notification`](#fluent-community-course-structured-init-notification)

<a id="fluent-community-course-student-left"></a>

## `fluent_community/course/student_left`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a student's enrolment row is removed from a course.

It is the course version of `fluent_community/space/user_left`; courses never fire the space hook. Deleting the course itself does not fire it, because a bulk query removes the enrolments. Cancelling an enrolment that has not opened yet fires `fluent_community/course/scheduled_enrollment_removed` instead. Pro listens to cancel drip emails and to sync the CRM. It is registered as a FluentCRM automation trigger.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the student left. |
| 2 | `$userId` | `int` | WordPress user ID of the student who left. |
| 3 | `$by` | `string` | What triggered the removal: `self`, `by_admin` or `automation`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2583` | `$space` (Space)<br>`$userId` (int)<br>`$by` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/student_left', function ($course, $userId, $by) {
    // Your code here, with $course, $userId and $by...
}, 10, 3);
```

**Related:** [`fluent_community/course/enrolled`](#fluent-community-course-enrolled) · [`fluent_community/space/user_left`](/hooks/actions/spaces#fluent-community-space-user-left)

<a id="fluent-community-course-topic-completed"></a>

## `fluent_community/course/topic_completed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when completing a lesson makes every published lesson in its section complete for that student.

Core checks it inside the lesson-completion routine, right after `fluent_community/course/lesson_completed`. It counts only lessons with status `published`, so draft lessons do not hold completion back. It is checked only on the first completion of a lesson. Marking a lesson incomplete and completing it again does not fire it. It can fire again for the same section when the student completes a lesson added to that section later.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$topic` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section (module) that is now fully complete. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |
| 3 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson whose completion finished the section. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:610` | `$topic` (mixed)<br>`$userId` (int)<br>`$lesson` (CourseLesson) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/topic_completed', function ($topic, $userId, $lesson) {
    // Your code here, with $topic, $userId and $lesson...
}, 10, 3);
```

**Related:** [`fluent_community/course/enrolled`](#fluent-community-course-enrolled)

<a id="fluent-community-course-update-meta-settings-metaProvider"></a>

## `fluent_community/course/update_meta_settings_{metaProvider}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Dynamic action that gives a provider its part of the course settings form to save.

The placeholder is the provider slug used when the section was added through `fluent_community/course/meta_fields`. Registration and saving must use the same key. It fires once per provider in the request's `meta_settings` map. It runs after the course fields are saved and the categories synced. The values arrive exactly as the form sent them, so sanitize them before you store them. `FluentExtendApi::addMetaBox()` wires up both halves for you.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$metaData` | `array` | The values sent for this provider, not sanitized. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course being saved. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:368` | `$metaData` (mixed)<br>`$course` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/update_meta_settings_{metaProvider}', function ($metaData, $course) {
    // Your code here, with $metaData and $course...
}, 10, 2);
```

**Related:** [`fluent_community/course/meta_fields`](/hooks/filters/courses#fluent-community-course-meta-fields) · [`fluent_community/space/update_meta_settings_{metaProvider}`](/hooks/actions/spaces#fluent-community-space-update-meta-settings-metaProvider)

<a id="fluent-community-course-updated"></a>

## `fluent_community/course/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a course is saved from the admin editor with at least one changed column.

A dirty check guards it, so a save that changes nothing is silent. Settings-only changes count, because `settings` is one column. The third argument is a `clone` of the model taken before the new values were filled. It is the only way to see an old value. Pro compares `settings.course_type` across the two to cancel drip emails when the course type changes. Category sync and the meta-settings actions run after this hook.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course after saving. |
| 2 | `$dirtyFields` | `array` | Changed attributes keyed by column, from `getDirty()`. |
| 3 | `$prevCourse` | `\FluentCommunity\Modules\Course\Model\Course` | A clone of the course as it was before the update. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:352` | `$course` (Course)<br>`$dirtyFields` (mixed)<br>`$prevCourse` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/updated', function ($course, $dirtyFields, $prevCourse) {
    // Your code here, with $course, $dirtyFields and $prevCourse...
}, 10, 3);
```

**Related:** [`fluent_community/course/published`](#fluent-community-course-published) · [`fluent_community/course/created`](#fluent-community-course-created)

<a id="fluent-community-course-welcome-banner-updated"></a>

## `fluent_community/course/welcome_banner_updated`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after course welcome banner settings are saved.

It runs after the settings are stored, so use it to clear a cache. The settings passed are the values after sanitizing and after the `fluent_community/update_course_welcome_banner_settings` filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 2 | `$settings` | `array` | The saved banner settings. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:574` | `$course` (Course)<br>`$settings` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/course/welcome_banner_updated', function ($course, $settings) {
    // Your code here, with $course and $settings...
}, 10, 2);
```

**Related:** [`fluent_community/update_course_welcome_banner_settings`](/hooks/filters/courses#fluent-community-update-course-welcome-banner-settings)

<a id="fluent-community-lesson-additional-media-updated"></a>

## `fluent_community/lesson/additional_media_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires at the end of a full lesson save so integrations can store media that is not a lesson column.

It fires on every save through the lesson update endpoint, even when nothing changed and `fluent_community/lesson/updated` stayed silent. The lesson PATCH endpoint does not fire it. The first argument is the whole request payload, not sanitized. That is on purpose: attached documents and other add-on media travel outside the lesson attributes. Sanitize anything you read from it. `$updateData` is what was filled onto the model.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$requestData` | `array` | The full request payload, not sanitized. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The saved lesson. |
| 3 | `$updateData` | `array` | The attributes filled onto the lesson after `fluent_community/lesson/update_data`: `title`, `status`, `meta`, and `message` when sent. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1226` | `$request->all()` (array)<br>`$lesson` (CourseLesson)<br>`$updateData` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/additional_media_updated', function ($requestData, $lesson, $updateData) {
    // Your code here, with $requestData, $lesson and $updateData...
}, 10, 3);
```

**Related:** [`fluent_community/lesson/updated`](#fluent-community-lesson-updated)

<a id="fluent-community-lesson-before-deleted"></a>

## `fluent_community/lesson/before_deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires just before a lesson row is deleted, while its relations can still be queried.

It fires from three places: deleting one lesson, deleting a section (once per lesson in it), and deleting a whole course (once per lesson in every section). When a section is deleted, the section row is already gone when this fires. Core uses it to remove the lesson's comments, reactions, completion rows, media and video-watched records. Pro's lesson email also cancels its pending job here. A course delete runs all of this for every lesson.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:457` | `$courseLesson` (CourseLesson) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1052` | `$lesson` (CourseLesson) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1349` | `$lesson` (CourseLesson) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/before_deleted', function ($lesson) {
    // Your code here, with $lesson...
}, 10, 1);
```

**Related:** [`fluent_community/section/before_deleted`](#fluent-community-section-before-deleted)

<a id="fluent-community-lesson-created"></a>

## `fluent_community/lesson/created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 4

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:422` | `$newLesson` (CourseLesson)<br>`$newTopic` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1024` | `$newLesson` (CourseLesson)<br>`$newSection` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1138` | `$lesson` (CourseLesson)<br>`$topic` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1408` | `$newLesson` (CourseLesson)<br>`$newLesson->topic` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/created', function ($newLesson, $newTopic) {
    // Your code here, with $newLesson and $newTopic...
}, 10, 2);
```

<a id="fluent-community-lesson-duplicated"></a>

## `fluent_community/lesson/duplicated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a lesson is copied within its section.

The copy is a full `replicate()` with a fresh slug and a unique (Copy) title. Its priority places it right after the original. Sibling priorities are already renumbered, and attached documents are already copied. `fluent_community/lesson/created` fires just before this hook. Mind the argument order: the new lesson comes first.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$newLesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The copy, reloaded from the database. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson it was copied from. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1409` | `$newLesson` (CourseLesson)<br>`$lesson` (CourseLesson) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/duplicated', function ($newLesson, $lesson) {
    // Your code here, with $newLesson and $lesson...
}, 10, 2);
```

**Related:** [`fluent_community/lesson/create_data`](/hooks/filters/courses#fluent-community-lesson-create-data)

<a id="fluent-community-lesson-published"></a>

## `fluent_community/lesson/published`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1222` | `$lesson` (CourseLesson) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1330` | `$lesson` (CourseLesson) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/published', function ($lesson) {
    // Your code here, with $lesson...
}, 10, 1);
```

<a id="fluent-community-lesson-updated"></a>

## `fluent_community/lesson/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires after a lesson is saved, patched or moved with at least one changed column.

A dirty check guards it, so a save that changes nothing is silent. It fires from three endpoints: the full lesson update, the lesson PATCH, and moving a lesson to another section. After the full update, `fluent_community/lesson/additional_media_updated` fires every time, even when nothing changed. The third argument is `true` only when this save moved the lesson to `published` from another status. A move always passes `false`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson after saving. |
| 2 | `$dirtyFields` | `array` | Changed attributes keyed by column, from `getDirty()`. |
| 3 | `$isNewlyPublished` | `bool` | Whether this save published a lesson that was not published before. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:842` | `$lesson` (CourseLesson)<br>`$dirtyFields` (mixed)<br>`false` (bool) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1219` | `$lesson` (CourseLesson)<br>`$dirtyFields` (mixed)<br>`$isNewlyPublished` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1327` | `$lesson` (CourseLesson)<br>`$dirtyFields` (mixed)<br>`$isNewlyPublished` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/updated', function ($lesson, $dirtyFields, $isNewlyPublished) {
    // Your code here, with $lesson, $dirtyFields and $isNewlyPublished...
}, 10, 3);
```

**Related:** [`fluent_community/lesson/update_data`](/hooks/filters/courses#fluent-community-lesson-update-data) · [`fluent_community/lesson/additional_media_updated`](#fluent-community-lesson-additional-media-updated)

<a id="fluent-community-lesson-video-watched"></a>

## `fluent_community/lesson/video_watched`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires the first time a student watches enough of a gated lesson video to allow completion.

A watched record backs it, so it fires once per student per lesson. Watching again does not fire it, and neither does reactivating an existing record. Watching the video does not complete the lesson. Completion is a separate request, which this hook only allows.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The gated lesson. |
| 2 | `$userId` | `int` | WordPress user ID of the student. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:158` | `$lesson` (CourseLesson)<br>`$userId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/lesson/video_watched', function ($lesson, $userId) {
    // Your code here, with $lesson and $userId...
}, 10, 2);
```

**Related:** [`fluent_community/is_allowed_to_complete_lesson`](/hooks/filters/courses#fluent-community-is-allowed-to-complete-lesson) · [`fluent_community/lesson_video_gate/default_threshold`](/hooks/filters/courses#fluent-community-lesson-video-gate-default-threshold)

<a id="fluent-community-quiz-graded"></a>

## `fluent_community/quiz/graded`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires when a manually graded quiz result stops being pending.

It fires on that change only. The result row is saved with its new answers, score and status by the time this runs. Grading a result that is no longer pending does not fire it again. Pro's own listener creates the student's notification and sends the graded email in the same request. A slow listener here makes the grader's request slower.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$result` | `\FluentCommunityPro\App\Modules\Quiz\QuizModel` | The graded result, read again from the saved row. |
| 2 | `$quiz` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The quiz lesson. |
| 3 | `$byUserId` | `int` | The user who graded it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:374` | `$result` (mixed)<br>`$quiz` (mixed)<br>`get_current_user_id()` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/quiz/graded', function ($result, $quiz, $byUserId) {
    // Your code here, with $result, $quiz and $byUserId...
}, 10, 3);
```

**Related:** [`fluent_community/quiz/send_graded_email`](/hooks/filters/courses#fluent-community-quiz-send-graded-email) · [`fluent_community/quiz/submitted`](#fluent-community-quiz-submitted)

<a id="fluent-community-quiz-submitted"></a>

## `fluent_community/quiz/submitted`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after a student submits a quiz and the attempt is scored and saved.

It fires on every submission, re-attempts included. A student has one result row per quiz, which each attempt overwrites. The attempt counter is in `$quizResult->meta['attempts']`. The row is saved, so `$quizResult->score` (0 to 100) and `$quizResult->status` are stored. The status is `pending` while written answers wait for manual grading, and `fluent_community/quiz/graded` fires later. Otherwise it is `passed` or `failed` when the lesson has a passing score enabled, and `published` when not. If the lesson meta sets `hide_result`, the correct and incorrect flags are removed from `$quizResult->message` before this runs. That change is made on the object only; the stored row keeps the flags.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$quizResult` | `\FluentCommunityPro\App\Modules\Quiz\QuizModel` | The saved result: score, status, meta and per-question message map. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The student who submitted. |
| 3 | `$quiz` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The quiz lesson that was answered. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:276` | `$quizResult` (mixed)<br>`$user` (User)<br>`$quiz` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/quiz/submitted', function ($quizResult, $user, $quiz) {
    // Your code here, with $quizResult, $user and $quiz...
}, 10, 3);
```

**Related:** [`fluent_community/question_types`](/hooks/filters/courses#fluent-community-question-types)

<a id="fluent-community-section-before-deleted"></a>

## `fluent_community/section/before_deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires just before a course section is deleted.

The order differs between the two call sites. Deleting a course fires this before the section's lessons are removed. Deleting one section fires this, deletes the section row, and then walks the lessons. On that path the section no longer exists when the per-lesson hooks run. Pro uses it to cancel drip emails.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:454` | `$courseTopic` (mixed) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1042` | `$topic` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/section/before_deleted', function ($section) {
    // Your code here, with $section...
}, 10, 1);
```

**Related:** [`fluent_community/lesson/before_deleted`](#fluent-community-lesson-before-deleted)

<a id="fluent-community-section-created"></a>

## `fluent_community/section/created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:412` | `$newTopic` (mixed)<br>`$newCourse` (Course) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:872` | `$section` (mixed)<br>`$course` (Course) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1013` | `$newSection` (mixed)<br>`$toCourse` (Course) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/section/created', function ($newTopic, $newCourse) {
    // Your code here, with $newTopic and $newCourse...
}, 10, 2);
```

<a id="fluent-community-section-reactions-count-updated"></a>

## `fluent_community/section/reactions_count_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a section's drip offset changes, normally on a structured course.

It has nothing to do with reactions. Structured courses release each section a number of days after the student enrols. The section row stores that offset in its reused `reactions_count` column, hence the name. The hook fires only when `reactions_count` is dirty. The request field is accepted only on a structured course. Setting a release date resets the offset to 0, and setting an offset clears the release date. So the two hooks rarely fire for the same save. Pro listens to reschedule the section email when that email is on.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the section belongs to. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section, already saved with the new offset. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:976` | `$course` (Course)<br>`$topic` (mixed)<br>`$prevTopic` (mixed)<br>`$request->all()` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/section/reactions_count_updated', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/section/scheduled_at_updated`](#fluent-community-section-scheduled-at-updated)

<a id="fluent-community-section-scheduled-at-updated"></a>

## `fluent_community/section/scheduled_at_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a section's release date changes on a scheduled course.

It fires only when `scheduled_at` is dirty, so only when the date actually moved. The request field is accepted only on a scheduled course. Pro cancels and re-queues the section email in response, but only if that section's email is on.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the section belongs to. |
| 2 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section, already saved with the new date. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:973` | `$course` (Course)<br>`$topic` (mixed)<br>`$prevTopic` (mixed)<br>`$request->all()` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/section/scheduled_at_updated', function ($course, $section) {
    // Your code here, with $course and $section...
}, 10, 2);
```

**Related:** [`fluent_community/section/reactions_count_updated`](#fluent-community-section-reactions-count-updated) · [`fluent_community/section/update_data`](/hooks/filters/courses#fluent-community-section-update-data)

