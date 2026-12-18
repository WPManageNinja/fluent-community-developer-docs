---
title: "Courses Filters"
description: "Courses filter hooks for FluentCommunity."
---

# Courses Filters

48 unique filter hooks currently map to this category, across 49 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/admin_course_comments_api_response`](#fluent-community-admin-course-comments-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:518` |
| [`fluent_community/admin_course_exportable_students_api_response`](#fluent-community-admin-course-exportable-students-api-response) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:1030` |
| [`fluent_community/admin_course_lesson_api_response`](#fluent-community-admin-course-lesson-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1097` |
| [`fluent_community/admin_course_lessons_api_response`](#fluent-community-admin-course-lessons-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1081` |
| [`fluent_community/admin_course_non_members_api_response`](#fluent-community-admin-course-non-members-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1466` |
| [`fluent_community/admin_course_other_instructors_api_response`](#fluent-community-admin-course-other-instructors-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1539` |
| [`fluent_community/admin_course_section_api_response`](#fluent-community-admin-course-section-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:781` |
| [`fluent_community/admin_course_sections_api_response`](#fluent-community-admin-course-sections-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:764` |
| [`fluent_community/admin_course_students_api_response`](#fluent-community-admin-course-students-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:573` |
| [`fluent_community/admin_courses_api_response`](#fluent-community-admin-courses-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:66` |
| [`fluent_community/all_courses_api_response`](#fluent-community-all-courses-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:666` |
| [`fluent_community/all_space_courses_api_response`](#fluent-community-all-space-courses-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:861` |
| [`fluent_community/content_blocks/course_ratings`](#fluent-community-content-blocks-course-ratings) | Core | 1 | `fluent-community/Modules/ContentBlocks/Services/CourseData.php:121` |
| [`fluent_community/course_api_response`](#fluent-community-course-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:164` |
| [`fluent_community/course_info`](#fluent-community-course-info) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:212` |
| [`fluent_community/course_lesson_api_response`](#fluent-community-course-lesson-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:219` |
| [`fluent_community/course_lesson_fullscreen_default`](#fluent-community-course-lesson-fullscreen-default) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:790` |
| [`fluent_community/course_section_collapse_default`](#fluent-community-course-section-collapse-default) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:789` |
| [`fluent_community/course_view_json_ld`](#fluent-community-course-view-json-ld) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1212` |
| [`fluent_community/course_welcome_banner`](#fluent-community-course-welcome-banner) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/ProHelper.php:416` |
| [`fluent_community/course/access_message_html`](#fluent-community-course-access-message-html) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:1072` |
| [`fluent_community/course/can_view_lesson`](#fluent-community-course-can-view-lesson) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:302` |
| [`fluent_community/course/exportable_student_row`](#fluent-community-course-exportable-student-row) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:1020` |
| [`fluent_community/course/lesson_access_info`](#fluent-community-course-lesson-access-info) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:303` |
| [`fluent_community/course/lesson_completion_response`](#fluent-community-course-lesson-completion-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:496` |
| [`fluent_community/course/meta_fields`](#fluent-community-course-meta-fields) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1492` |
| [`fluent_community/course/processed`](#fluent-community-course-processed) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:257` |
| [`fluent_community/courses_api_response`](#fluent-community-courses-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:104` |
| [`fluent_community/get_course_api_response`](#fluent-community-get-course-api-response) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:126` |
| [`fluent_community/get_course_welcome_banner_settings`](#fluent-community-get-course-welcome-banner-settings) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:548` |
| [`fluent_community/is_allowed_to_complete_lesson`](#fluent-community-is-allowed-to-complete-lesson) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:468` |
| [`fluent_community/lesson_video_gate/auto_complete_delay`](#fluent-community-lesson-video-gate-auto-complete-delay) | Core | 1 | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:78` |
| [`fluent_community/lesson_video_gate/default_threshold`](#fluent-community-lesson-video-gate-default-threshold) | Core | 1 | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:85` |
| [`fluent_community/lesson_view_json_ld`](#fluent-community-lesson-view-json-ld) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1330` |
| [`fluent_community/lesson/create_data`](#fluent-community-lesson-create-data) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1132` |
| [`fluent_community/lesson/get_public_meta`](#fluent-community-lesson-get-public-meta) | Core | 1 | `fluent-community/Modules/Course/Model/CourseLesson.php:376` |
| [`fluent_community/lesson/patch_meta`](#fluent-community-lesson-patch-meta) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1310` |
| [`fluent_community/lesson/sanitize_meta`](#fluent-community-lesson-sanitize-meta) | Core | 1 | `fluent-community/Modules/Course/Services/CourseHelper.php:867` |
| [`fluent_community/lesson/update_data`](#fluent-community-lesson-update-data) | Core | 2 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1211` |
| [`fluent_community/profile_courses_api_response`](#fluent-community-profile-courses-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:771` |
| [`fluent_community/question_types`](#fluent-community-question-types) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/QuizHelper.php:14` |
| [`fluent_community/quiz/exportable_result_row`](#fluent-community-quiz-exportable-result-row) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:442` |
| [`fluent_community/quiz/exportable_result_rows`](#fluent-community-quiz-exportable-result-rows) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:454` |
| [`fluent_community/quiz/send_graded_email`](#fluent-community-quiz-send-graded-email) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Quiz/QuizGradedNotifier.php:70` |
| [`fluent_community/section/update_data`](#fluent-community-section-update-data) | Core | 1 | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:959` |
| [`fluent_community/seo/course_offers`](#fluent-community-seo-course-offers) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:627` |
| [`fluent_community/seo/course_workload`](#fluent-community-seo-course-workload) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:708` |
| [`fluent_community/update_course_welcome_banner_settings`](#fluent-community-update-course-welcome-banner-settings) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:570` |

<a id="fluent-community-admin-course-comments-api-response"></a>

## `fluent_community/admin_course_comments_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the comment list on the course admin screen.

The list holds comments on posts in this course, which are its lessons, newest first and paginated. Each comment has its post and author profile loaded. The handler hides `user_email` on the user relation and sets `comments_open` from the post's comment settings. It sets `liked` on comments the current user has reacted to.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `comments`, which holds the paginated comments. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:518` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_comments_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-admin-course-exportable-students-api-response"></a>

## `fluent_community/admin_course_exportable_students_api_response`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the whole course student export after every row is built.

It runs once, after `fluent_community/course/exportable_student_row` has run for each student.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload. Its `students` key holds the list of rows. |
| 2 | `$requestData` | `array` | The full request parameters. |
| 3 | `$courseId` | `int` | The course the export was requested for. |

**Return:** The export payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:1030` | `[ 'students' => $rows, ]` (array)<br>`$request->all()` (array)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_exportable_students_api_response', function ($data, $requestData, $courseId) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/course/exportable_student_row`](#fluent-community-course-exportable-student-row)

<a id="fluent-community-admin-course-lesson-api-response"></a>

## `fluent_community/admin_course_lesson_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters one lesson as the course editor receives it.

The lesson comes with its `topic` and `course` relations loaded. Its meta is not redacted, because this is the editing view. `fluent_community/lesson/get_public_meta` does not run on this path.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `lesson`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1097` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_lesson_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course_lesson_api_response`](#fluent-community-course-lesson-api-response)

<a id="fluent-community-admin-course-lessons-api-response"></a>

## `fluent_community/admin_course_lessons_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the lesson list that the course editor receives.

The lessons are ordered by `priority`, then by ID. A `topic_id` request parameter narrows the list to one section. Every status is included, so drafts and archived lessons are in the list. The lessons are raw models: the student-facing formatting and meta redaction do not apply.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `lessons`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1081` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_lessons_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_lesson_api_response`](#fluent-community-admin-course-lesson-api-response)

<a id="fluent-community-admin-course-non-members-api-response"></a>

## `fluent_community/admin_course_non_members_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of users who can be enrolled in a course.

This list feeds the add-student picker. It holds users who have no membership row in the course. `user_email` is selected only when the current user has the `list_users` capability, so do not assume it is present. Without that capability, the search covers only users with an active community profile. The result is paginated at 100 per page.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `users`, which holds paginated user models. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1466` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_non_members_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_students_api_response`](#fluent-community-admin-course-students-api-response)

<a id="fluent-community-admin-course-other-instructors-api-response"></a>

## `fluent_community/admin_course_other_instructors_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the candidate list for adding a co-instructor to a course.

The handler searches WordPress users by display name and returns at most 100 rows. It does not filter by role or by any existing course role. Despite the name, the list is not limited to people who already teach a course. A viewer with the `list_users` capability also searches by email and gets `user_email` in each row. Without that capability, only users with an active community profile are listed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `instructors`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1539` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_other_instructors_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_non_members_api_response`](#fluent-community-admin-course-non-members-api-response)

<a id="fluent-community-admin-course-section-api-response"></a>

## `fluent_community/admin_course_section_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters one section, with its lessons, as the course editor receives it.

The handler looks the section up by course and ID together, so it cannot fetch a section from another course. It loads every lesson, whatever its status. The payload key is `topic`, because sections are `CourseTopic` models internally.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `topic`, which holds the section and its lessons. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:781` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_section_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_sections_api_response`](#fluent-community-admin-course-sections-api-response)

<a id="fluent-community-admin-course-sections-api-response"></a>

## `fluent_community/admin_course_sections_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the section list that the course editor receives.

The `conditions` request parameter decides what is loaded. With `only_published` in `conditions`, only published sections and their published lessons come back. With `conditions` empty, every section comes back with every lesson, drafts included. With any other `conditions` value, no lessons are loaded. `lockscreen` is added only when the request sets `with_lock_screen`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `sections`, each with its `lessons` when they were loaded, and `lockscreen` when requested. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:764` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_sections_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_section_api_response`](#fluent-community-admin-course-section-api-response)

<a id="fluent-community-admin-course-students-api-response"></a>

## `fluent_community/admin_course_students_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the enrolled-student list on the course admin screen.

Only rows whose membership role is `student` are joined in, so course admins and instructors do not appear. Each profile is limited to the public XProfile fields. Each also has a `progress` percentage, read for the whole page in one bulk query. Before the query runs, the handler checks `sort_by` and `sort_dir` against fixed lists and falls back to defaults.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `students`, which holds paginated profiles. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:573` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_course_students_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/admin_course_non_members_api_response`](#fluent-community-admin-course-non-members-api-response)

<a id="fluent-community-admin-courses-api-response"></a>

## `fluent_community/admin_courses_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the paginated course list on the admin courses screen.

Each course has `students_count`, `sectionsCount`, `lessonsCount` and its owner. A course without a cover photo gets a placeholder image. Drafts are included. The `status` and `sort_by` request parameters are already applied to the query. `course_categories` is filled only when the request sets `with_categories`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `courses` (paginated) and `course_categories`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:66` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/admin_courses_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course_info`](#fluent-community-course-info)

<a id="fluent-community-all-courses-api-response"></a>

## `fluent_community/all_courses_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a paginated course list in which each course carries its full detail payload.

Unlike the directory listing, each entry has been through `CourseController::processCourse()`. Sections, lessons and per-lesson access decisions are already resolved, so this response is expensive. For the same reason, `fluent_community/course/processed` runs once per course before this filter. The list holds published courses, plus a course creator's own courses. A viewer who is not a community moderator sees only public and private courses, plus courses they study in or created. `total` is the count before pagination.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `courses` (fully processed) and `total`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:666` | `[ 'courses' => $formattedCourses, 'total' => $courses->total(), ]` (array)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/all_courses_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/courses_api_response`](#fluent-community-courses-api-response) · [`fluent_community/course/processed`](#fluent-community-course-processed)

<a id="fluent-community-all-space-courses-api-response"></a>

## `fluent_community/all_space_courses_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the flat list of every space and course that admin pickers use.

The handler queries without global scopes and without any privacy or membership filter. Secret spaces and unpublished courses are therefore included, which is why the endpoint requires a site admin. The rows are ordered by `serial`. The admin space and course selector loads this list.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `all_spaces`, which holds every `community` and `course` row. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:861` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/all_space_courses_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-content-blocks-course-ratings"></a>

## `fluent_community/content_blocks/course_ratings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Supplies the ratings that the Course Catalog and Course Card blocks show on each course.

Each block that shows ratings applies the filter once per render, with all the courses it is about to show. Return an array keyed by course id, where each value holds `average` (0 to 5) and `count` (number of reviews). Core drops entries with a count of 0 and clamps the average to 0–5. The blocks then print a star, the average and the count, with a full sentence for screen readers. With no callback the ratings do not show, and the block settings hide the Rating option. Pro answers this filter from its stored course review summaries, so a second handler only matters for another review source.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$ratings` | `array` | Empty. Fill it with `[ course id => [ 'average' => float, 'count' => int ] ]`. |
| 2 | `$courses` | `\FluentCommunity\Modules\Course\Model\Course[]` | The published courses the block renders, already limited to what the visitor may see. |

**Return:** The ratings array. Courses missing from it show no rating.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/ContentBlocks/Services/CourseData.php:121` | `[]` (array)<br>`$list` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/content_blocks/course_ratings', function ($ratings, $courses) {
    // Change $ratings here, using the other arguments if needed...
    return $ratings;
}, 10, 2);
```

<a id="fluent-community-course-api-response"></a>

## `fluent_community/course_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response for a course fetched by slug, as on the course landing page.

The by-slug endpoint does more than the by-ID one. Unless the course hides the instructor view, it also loads the creator, the creator's total course count and the rendered bio. It adds the creator's total student count only when the course setting `show_instructor_students_count` is on. The rest is the shared `processCourse()` payload, so `fluent_community/course/processed` has already run.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The processed course payload: `course`, `sections` and the progress `track`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:164` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/get_course_api_response`](#fluent-community-get-course-api-response) · [`fluent_community/course/processed`](#fluent-community-course-processed)

<a id="fluent-community-course-info"></a>

## `fluent_community/course_info`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the course model returned to the admin course editor.

It serves only the admin single-course endpoint. By then the model has admin-only extras: its owner, `students_count`, `course_type` copied out of settings, the lockscreen and `category_ids`. When the course has students, it also has the completed count and the average progress. Pro's quiz module uses this filter to add the quiz route to the editor navigation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course, with admin statistics attached. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `\FluentCommunity\Modules\Course\Model\Course`: the model, returned to the client under a `course` key.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:212` | `$course` (Course)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_info', function ($course, $requestData) {
    // Change $course here, using the other arguments if needed...
    return $course;
}, 10, 2);
```

**Related:** [`fluent_community/admin_courses_api_response`](#fluent-community-admin-courses-api-response)

<a id="fluent-community-course-lesson-api-response"></a>

## `fluent_community/course_lesson_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response for a single lesson opened by slug.

The lesson has already been checked against the drip schedule, the enrolment and the access filters, and formatted to match. Its body is parsed only when the viewer may see it. `is_locked`, `lock_type` and `unlock_date` describe the result. To change access itself, use `fluent_community/course/lesson_access_info`. This filter runs too late for that.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `lesson`, which holds the formatted lesson. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:219` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_lesson_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course/lesson_access_info`](#fluent-community-course-lesson-access-info) · [`fluent_community/lesson/get_public_meta`](#fluent-community-lesson-get-public-meta)

<a id="fluent-community-course-lesson-fullscreen-default"></a>

## `fluent_community/course_lesson_fullscreen_default`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the lesson view opens in fullscreen mode by default.

The value reaches the front end as `portal_vars.course_lesson_fullscreen`. The lesson view uses it only as the fallback for the viewer's stored `lesson_fs` preference. A viewer who has already toggled fullscreen keeps their own setting, so this affects first-time viewers. Return the string `'yes'`, because the check compares against that string.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fullscreen` | `string` | `yes` to open in fullscreen, `no` otherwise. `no` by default. |

**Return:** `string`: `'yes'` or `'no'`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:790` | `'no'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_lesson_fullscreen_default', function ($fullscreen) {
    // Change $fullscreen here...
    return $fullscreen;
}, 10, 1);
```

**Related:** [`fluent_community/course_section_collapse_default`](#fluent-community-course-section-collapse-default)

<a id="fluent-community-course-section-collapse-default"></a>

## `fluent_community/course_section_collapse_default`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether course sections start collapsed in the course view.

The value reaches the front end as `portal_vars.course_sections_collapsed`. The course view compares it loosely with `'yes'`, so return the string, not a boolean. It sets the starting state only. Once a viewer opens or closes a section, their choice wins for the rest of the visit.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$collapsed` | `string` | `yes` to start collapsed, `no` to start expanded. `no` by default. |

**Return:** `string`: `'yes'` or `'no'`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:789` | `'no'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_section_collapse_default', function ($collapsed) {
    // Change $collapsed here...
    return $collapsed;
}, 10, 1);
```

**Related:** [`fluent_community/course_lesson_fullscreen_default`](#fluent-community-course-lesson-fullscreen-default)

<a id="fluent-community-course-view-json-ld"></a>

## `fluent_community/course_view_json_ld`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the JSON-LD block printed on a course landing page.

It starts empty, so no structured data is printed unless a callback fills it. Pro's sitemap module supplies a `Course` graph. The filter runs only on the `course_view` route, and only when the course is published and not `secret`. It runs in both headless and classic portal rendering. The result is encoded with `JSON_HEX_TAG` and related flags, so markup in the values cannot break out of the script tag.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$jsonLd` | `array` | The structured-data graph. Empty by default. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The course, loaded as a base space. |
| 3 | `$data` | `array` | The render payload so far, including the resolved title, description and featured image. |

**Return:** `array`: JSON-encoded into an `application/ld+json` script tag. An empty array prints nothing.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1212` | `[]` (array)<br>`$space` (Space)<br>`$data` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_view_json_ld', function ($jsonLd, $space, $data) {
    // Change $jsonLd here, using the other arguments if needed...
    return $jsonLd;
}, 10, 3);
```

**Related:** [`fluent_community/feed_view_json_ld`](/hooks/filters/feeds#fluent-community-feed-view-json-ld) · [`fluent_community/portal_head_meta`](/hooks/actions/rendering#fluent-community-portal-head-meta)

<a id="fluent-community-course-welcome-banner"></a>

## `fluent_community/course_welcome_banner`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the welcome banner shown on a course, per audience.

When the banner for that view is not enabled, the function returns `null` before the filter runs. Callbacks therefore see only enabled banners. The raw Markdown `description` has been removed, and the rendered version is kept. For the `not_enrolled` view, the `allowClose` flag is removed too, so members who are not enrolled cannot dismiss that banner.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$banner` | `array` | The banner settings for this view. |
| 2 | `$view` | `string` | Either `enrolled` or `not_enrolled`. |
| 3 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |

**Return:** The banner settings array, or `null` to show no banner.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:416` | `$banner` (mixed)<br>`$view` (mixed)<br>`$course` (Course) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course_welcome_banner', function ($banner, $view, $course) {
    // Change $banner here, using the other arguments if needed...
    return $banner;
}, 10, 3);
```

**Related:** [`fluent_community/get_course_welcome_banner_settings`](#fluent-community-get-course-welcome-banner-settings) · [`fluent_community/update_course_welcome_banner_settings`](#fluent-community-update-course-welcome-banner-settings)

<a id="fluent-community-course-access-message-html"></a>

## `fluent_community/course/access_message_html`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the HTML shown in place of a lesson the current user cannot view.

The default markup is an `fcom_locker` block. Its wording already depends on the lock reason: sequential progress, a future open date for the lesson or the course, or no enrolment. `$config` carries `is_locked`, `lock_type` and `unlock_date`. Once the string is built, these keys are the only way to tell the cases apart. The return value is rendered as HTML, so escape any user-supplied text yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$accessMessage` | `string` | The default locked-lesson HTML. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course being viewed. |
| 3 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The locked lesson. |
| 4 | `$config` | `array` | Lock context: `is_locked`, `lock_type` (for example `sequential` or `course_opens`) and `unlock_date`. |

**Return:** `string`: the HTML to render in place of the lesson body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:1072` | `$accessMessage` (mixed)<br>`$course` (Course)<br>`$lesson` (CourseLesson)<br>`$config` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/access_message_html', function ($accessMessage, $course, $lesson, $config) {
    // Change $accessMessage here, using the other arguments if needed...
    return $accessMessage;
}, 10, 4);
```

**Related:** [`fluent_community/course/can_view_lesson`](#fluent-community-course-can-view-lesson)

<a id="fluent-community-course-can-view-lesson"></a>

## `fluent_community/course/can_view_lesson`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether a user may view a particular lesson.

`CourseHelper::resolveLessonAccess()` applies it just before the companion filter `fluent_community/course/lesson_access_info`. That filter can still override the decision and attach a lock reason, so returning `true` here is not the final word. This filter does not run when the course or the lesson is unpublished and the user is not a course admin. Pro attaches a callback that grants access to any lesson marked `is_free_preview`. That callback accepts only the first two arguments. Register yours with the `$accepted_args` count you need.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canView` | `bool` | The starting decision: `true` when the user is enrolled and the section is open, is a course admin, or the course allows public lesson views. Sequential progress and lesson drip are applied later, in `fluent_community/course/lesson_access_info`. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson being requested. |
| 3 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the lesson belongs to. |
| 4 | `$user` | `\FluentCommunity\App\Models\User` | The user requesting the lesson. |

**Return:** `bool`: `true` to grant access.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:302` | `$initialCanView` (mixed)<br>`$lesson` (CourseLesson)<br>`$course` (Course)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/can_view_lesson', function ($canView, $lesson, $course, $user) {
    // Change $canView here, using the other arguments if needed...
    return $canView;
}, 10, 4);
```

**Related:** [`fluent_community/course/access_message_html`](#fluent-community-course-access-message-html)

<a id="fluent-community-course-exportable-student-row"></a>

## `fluent_community/course/exportable_student_row`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters one row of the course student export.

It runs once per student. The keys are column headings: Name, Email, Username, Progress, Enrollment Date and Last Activity. Adding a key adds a column. Email is empty unless the current user has the `list_users` capability. Only students are exported, at most 5000 of them. Progress is computed in bulk beforehand, so a callback should not query it again per row.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$row` | `array` | Column heading => value map for one student. |
| 2 | `$student` | `\FluentCommunity\App\Models\XProfile` | The student profile, with `user` and `space_pivot` loaded. |
| 3 | `$progress` | `int` | Completion percentage for this course. |
| 4 | `$courseId` | `int` | The course the export was requested for. |

**Return:** The row map to write to the export.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:1020` | `array (6 keys: Name, Email, Username, …)` (array)<br>`$student` (mixed)<br>`$progress` (mixed)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/exportable_student_row', function ($row, $student, $progress, $courseId) {
    // Change $row here, using the other arguments if needed...
    return $row;
}, 10, 4);
```

**Related:** [`fluent_community/admin_course_exportable_students_api_response`](#fluent-community-admin-course-exportable-students-api-response)

<a id="fluent-community-course-lesson-access-info"></a>

## `fluent_community/course/lesson_access_info`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the access decision for a lesson, together with the reason it is locked.

It runs right after `fluent_community/course/can_view_lesson`. That filter's result arrives here as `can_view`, and a callback may overturn it. Set `lock_type` to explain a lock: the value reaches the front end and picks the locked-lesson wording. A callback may also set `unlock_date`. When `can_view` ends up truthy, core clears `lock_type` and removes `unlock_date`. Core can still change the lock reason afterwards: for a member whose enrolment opens later, it sets `lock_type` to `course_opens`. Pro's lesson-drip lock (priority 9) and sequential-progress lock (priority 10) run here. `$ctx` tells you how the starting decision was reached, so you do not need to query again.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$access` | `array` | `can_view` (bool) and `lock_type` (string, empty by default). |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson being resolved. |
| 3 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course it belongs to. |
| 4 | `$user` | `\FluentCommunity\App\Models\User` | The viewer, or `null` for a guest. |
| 5 | `$ctx` | `array` | How the starting decision was reached: `enrollment`, `section`, `is_admin`, `has_section_access` and `has_public_access`. |

**Return:** `array`: keep the `can_view` and `lock_type` keys, because the caller reads both directly.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:303` | `[ 'can_view' => $canView, 'lock_type' => '', ]` (array)<br>`$lesson` (CourseLesson)<br>`$course` (Course)<br>`$user` (User)<br>`$ctx` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/lesson_access_info', function ($access, $lesson, $course, $user, $ctx) {
    // Change $access here, using the other arguments if needed...
    return $access;
}, 10, 5);
```

**Related:** [`fluent_community/course/can_view_lesson`](#fluent-community-course-can-view-lesson) · [`fluent_community/course/access_message_html`](#fluent-community-course-access-message-html)

<a id="fluent-community-course-lesson-completion-response"></a>

## `fluent_community/course/lesson_completion_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Add to the response of a lesson completion. When the lesson completes the course, the course/completed actions have already run, so their results (Pro: the issued certificate) can be returned here.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:496` | `array (3 keys: message, track, is_completed)` (array)<br>`$course` (Course)<br>`$lesson` (CourseLesson)<br>`$isCompleted` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/lesson_completion_response', function ($param1, $course, $lesson, $isCompleted) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 4);
```

<a id="fluent-community-course-meta-fields"></a>

## `fluent_community/course/meta_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Collects extra settings sections to show on a course's settings screen.

It is the course version of `fluent_community/space/meta_fields`. It uses the same section shape and the same paired save action, `fluent_community/course/update_meta_settings_{provider}`. Unlike the space filter, it passes a third argument: the raw request payload. `FluentExtendApi::addMetaBox()` registers its callback with two arguments, so declare the count you need.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$metaFields` | `array` | Settings sections keyed by provider slug. Empty by default. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course whose settings are being shown. |
| 3 | `$requestData` | `array` | The full request payload. Declare it only if you need it. |

**Return:** `array`: the sections map. An empty array makes the endpoint return `null` for `meta_settings`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1492` | `[]` (array)<br>`$course` (Course)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/meta_fields', function ($metaFields, $course, $requestData) {
    // Change $metaFields here, using the other arguments if needed...
    return $metaFields;
}, 10, 3);
```

**Related:** [`fluent_community/space/meta_fields`](/hooks/filters/spaces#fluent-community-space-meta-fields)

<a id="fluent-community-course-processed"></a>

## `fluent_community/course/processed`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters one course while it is prepared for a detail response.

`CourseController::processCourse()` applies it. That method serves the course-by-ID endpoint, the course-by-slug endpoint and each entry of the all-courses listing. The filter runs before the course details are rendered and before the section and lesson lists are built, so those are not on the model yet. It does not run for a secret course when the viewer is neither enrolled (or scheduled) nor a course admin. Pro uses it to add the welcome banner, and picks the enrolled or not-enrolled variant from the context array.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course, with `is_course_admin` and `can_self_enroll` set. A private course the viewer has not joined also has `lockscreen_config`. |
| 2 | `$context` | `array` | `is_enrolled` (true for an active or a scheduled enrolment) and `is_scheduled` (true when the enrolment has not opened yet). |

**Return:** `\FluentCommunity\Modules\Course\Model\Course`: the model. The caller keeps using it as an object, so do not return an array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:257` | `$course` (Course)<br>`[ 'is_enrolled' => (bool)$seat, 'is_scheduled' => !$enrollment && $seat, ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/course/processed', function ($course, $context) {
    // Change $course here, using the other arguments if needed...
    return $course;
}, 10, 2);
```

**Related:** [`fluent_community/course`](/hooks/actions/courses#fluent-community-course) · [`fluent_community/course_api_response`](#fluent-community-course-api-response)

<a id="fluent-community-courses-api-response"></a>

## `fluent_community/courses_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the course directory response shown to members.

Each course in the list has already been through the by-reference `fluent_community/course` action. That action is the better place to change single courses. `course_categories` is filled only when the request sets `with_categories`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `courses` (a paginated set) and `course_categories`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:104` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/courses_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course`](/hooks/actions/courses#fluent-community-course) · [`fluent_community/all_courses_api_response`](#fluent-community-all-courses-api-response)

<a id="fluent-community-get-course-api-response"></a>

## `fluent_community/get_course_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response for a course fetched by numeric ID.

It holds the same `processCourse()` payload as the by-slug endpoint, without the instructor block that only the by-slug endpoint builds. Both endpoints refuse an unpublished course to anyone who is not a course admin. In that case the filter is never reached.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The processed course payload. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:126` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/get_course_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course_api_response`](#fluent-community-course-api-response)

<a id="fluent-community-get-course-welcome-banner-settings"></a>

## `fluent_community/get_course_welcome_banner_settings`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the course welcome banner settings returned to the admin editor.

This is the admin read path, not the render path. Both the `enrolled` and `not_enrolled` views are always present here, already merged over the defaults. Disabled views are included.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | Banner settings keyed by view. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |
| 3 | `$requestData` | `array` | The full request parameters. |

**Return:** The settings array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:548` | `$settings` (mixed)<br>`$course` (Course)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/get_course_welcome_banner_settings', function ($settings, $course, $requestData) {
    // Change $settings here, using the other arguments if needed...
    return $settings;
}, 10, 3);
```

**Related:** [`fluent_community/course_welcome_banner`](#fluent-community-course-welcome-banner)

<a id="fluent-community-is-allowed-to-complete-lesson"></a>

## `fluent_community/is_allowed_to_complete_lesson`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the current student may change a lesson's completion state.

It covers both directions: the third argument is `completed` or `incomplete`. A callback that only means to block completion must let `incomplete` through, as core's video gate does. Core attaches the video gate at priority 11, and Pro attaches the quiz pass requirement at priority 10. Either can refuse. Pro's quiz callback ignores the state, so it also blocks marking an unpassed quiz incomplete. The filter runs only for a published lesson the student can open; a locked lesson is refused before it. Returning `false` produces a 422 error. The controller adds a `video_watch_required` code and the threshold when the video gate blocks this lesson for the student. Any other refusal gets the generic message.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isAllowed` | `bool` | Whether the change is allowed. `true` by default. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The published lesson being marked. |
| 3 | `$state` | `string` | `completed` or `incomplete`. |

**Return:** `bool`: `false` rejects the request with a 422 error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseController.php:468` | `true` (bool)<br>`$lesson` (CourseLesson)<br>`$state` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/is_allowed_to_complete_lesson', function ($isAllowed, $lesson, $state) {
    // Change $isAllowed here, using the other arguments if needed...
    return $isAllowed;
}, 10, 3);
```

**Related:** [`fluent_community/course/lesson_completed`](/hooks/actions/courses#fluent-community-course-lesson-completed) · [`fluent_community/lesson_video_gate/default_threshold`](#fluent-community-lesson-video-gate-default-threshold)

<a id="fluent-community-lesson-video-gate-auto-complete-delay"></a>

## `fluent_community/lesson_video_gate/auto_complete_delay`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters how many seconds pass after a video ends before the lesson completes itself.

It defaults to 3. It matters only on lessons that enable the media block with a FluentPlayer video and turn on `auto_complete_on_video_end`, and only while FluentPlayer is active. The value is cast with `(int)`. A negative value falls back to 3, and `0` is kept, which completes the lesson at once. The browser-side tracker reads the value, so a change takes effect on the next page load.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$delay` | `int` | Delay in seconds. 3 by default. |

**Return:** `int`: cast to an integer. Negative values fall back to 3.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:78` | `self::AUTO_COMPLETE_DELAY` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson_video_gate/auto_complete_delay', function ($delay) {
    // Change $delay here...
    return $delay;
}, 10, 1);
```

**Related:** [`fluent_community/lesson_video_gate/default_threshold`](#fluent-community-lesson-video-gate-default-threshold)

<a id="fluent-community-lesson-video-gate-default-threshold"></a>

## `fluent_community/lesson_video_gate/default_threshold`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the percentage of a video a student must watch when the lesson sets no threshold of its own.

It defaults to 80. The value is cast with `(int)` and then clamped: zero or less falls back to 80, and more than 100 becomes 100. A lesson's own `video_completion_threshold` always wins over this value. The server-side gate uses the result. So does the front-end tracker, which reads it from the injected `fcomLessonVideoGate` variables.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$threshold` | `int` | Required watch percentage. 80 by default. |

**Return:** `int`: cast and clamped to 1 to 100. Zero or negative values fall back to 80.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/LessonVideoGateService.php:85` | `self::DEFAULT_THRESHOLD` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson_video_gate/default_threshold', function ($threshold) {
    // Change $threshold here...
    return $threshold;
}, 10, 1);
```

**Related:** [`fluent_community/lesson_video_gate/auto_complete_delay`](#fluent-community-lesson-video-gate-auto-complete-delay) · [`fluent_community/is_allowed_to_complete_lesson`](#fluent-community-is-allowed-to-complete-lesson)

<a id="fluent-community-lesson-view-json-ld"></a>

## `fluent_community/lesson_view_json_ld`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1330` | `[]` (array)<br>`$lesson` (CourseLesson)<br>`$course` (Course)<br>`$data` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson_view_json_ld', function ($param1, $lesson, $course, $data) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 4);
```

<a id="fluent-community-lesson-create-data"></a>

## `fluent_community/lesson/create_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the attributes a new lesson is created with.

The default payload is small: title, section, course, a `draft` status, and a priority one above the current highest in the section. The second argument is the request object, not an array. Pro's quiz module reads it to detect a quiz lesson (`type` is `quiz`) and adds `content_type`. Anything you add must be fillable on `CourseLesson`, or `create()` drops it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lessonData` | `array` | `title`, `parent_id`, `space_id`, `status` and `priority`. |
| 2 | `$request` | `\FluentCommunity\Framework\Http\Request\Request` | The request object itself, not an array. |

**Return:** `array`: the attributes passed to `CourseLesson::create()`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1132` | `$lessonData` (mixed)<br>`$request` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson/create_data', function ($lessonData, $request) {
    // Change $lessonData here, using the other arguments if needed...
    return $lessonData;
}, 10, 2);
```

**Related:** [`fluent_community/lesson/update_data`](#fluent-community-lesson-update-data)

<a id="fluent-community-lesson-get-public-meta"></a>

## `fluent_community/lesson/get_public_meta`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the lesson meta that a student viewing the lesson receives.

It is the read-side counterpart of `fluent_community/lesson/sanitize_meta`. Core has already turned document entries into download URLs. When the viewer may not see the lesson, core has also emptied the document lists, the document IDs and the quiz questions, and removed the media block. A callback must not put privileged data back without checking. Three callbacks ship. The video gate adds the watch state. Pro's quiz module hides answer data. Pro's lesson email removes the email template keys. The filter does not receive the `canView` flag, only the redacted array.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$meta` | `array` | The lesson meta, redacted for the viewer. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson being shown. |

**Return:** `array`: the meta sent to the front end. Do not add anything a locked-out viewer should not see.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Model/CourseLesson.php:376` | `$meta` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson/get_public_meta', function ($meta, $lesson) {
    // Change $meta here, using the other arguments if needed...
    return $meta;
}, 10, 2);
```

**Related:** [`fluent_community/lesson/sanitize_meta`](#fluent-community-lesson-sanitize-meta) · [`fluent_community/course/lesson_access_info`](#fluent-community-course-lesson-access-info)

<a id="fluent-community-lesson-patch-meta"></a>

## `fluent_community/lesson/patch_meta`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lets an add-on validate and save its own lesson meta keys when the course editor patches a lesson.

The filter runs on the lesson PATCH endpoint, and only when the request sends a non-empty `meta` array. Core applies no key itself. The lesson's current meta arrives as `$meta`, and the keys from the request arrive raw as `$input`. The listener that owns a key validates it, sanitizes it and writes it into the array it returns. A sent key that no listener claims is not saved. Return a `WP_Error` to reject the whole request with its messages. If no callback is attached at all, the endpoint refuses the meta and asks for an up-to-date Pro. Pro's lesson drip stores its lesson release date here (priority 10), and Pro's lesson email stores its email keys (priority 11).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$meta` | `array` | The lesson's current meta. |
| 2 | `$input` | `array` | The meta keys sent in the request, raw: the listener sanitizes what it owns. |
| 3 | `$lesson` | `CourseLesson` | — |
| 4 | `$course` | `Course` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1310` | `$lesson->meta` (CourseLesson)<br>`$metaInput` (mixed)<br>`$lesson` (CourseLesson)<br>`$lesson->course` (Course) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson/patch_meta', function ($meta, $input, $lesson, $course) {
    // Change $meta here, using the other arguments if needed...
    return $meta;
}, 10, 4);
```

**Related:** [`fluent_community/course/lesson_access_info`](#fluent-community-course-lesson-access-info)

<a id="fluent-community-lesson-sanitize-meta"></a>

## `fluent_community/lesson/sanitize_meta`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the lesson meta after core has sanitized it and before it is saved.

Core keeps only the keys it knows and drops all others. The known keys are the lesson fields, plus the quiz fields on a quiz lesson. A callback does not receive the raw input, so it cannot recover a dropped key from the request. For add-on meta keys, use `fluent_community/lesson/patch_meta`. Core has also normalized the values. Yes/no fields become `yes` or `no`, the media block is emptied unless `enable_media` is `yes`, and numeric fields go through `absint()`. `passing_score` is capped at 100, and a non-zero `video_completion_threshold` is clamped to 1 to 100. Pro's quiz module sanitizes its question data here. Nothing downstream sanitizes what you return again.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$meta` | `array` | The sanitized lesson meta. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson being saved. |

**Return:** `array`: the caller merges it over the lesson's existing meta.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Services/CourseHelper.php:867` | `$meta` (mixed)<br>`$lesson` (CourseLesson) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson/sanitize_meta', function ($meta, $lesson) {
    // Change $meta here, using the other arguments if needed...
    return $meta;
}, 10, 2);
```

**Related:** [`fluent_community/lesson/get_public_meta`](#fluent-community-lesson-get-public-meta) · [`fluent_community/lesson/update_data`](#fluent-community-lesson-update-data)

<a id="fluent-community-lesson-update-data"></a>

## `fluent_community/lesson/update_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the attributes about to be written when a lesson is saved.

Two endpoints apply it. On the full lesson update, the array has already been through `array_filter()`, so empty values are gone. The one exception is `message`, which is added afterwards so that clearing a lesson body still saves. There, `meta` has already passed through `fluent_community/lesson/sanitize_meta` and been merged over the existing meta. On the lesson PATCH endpoint, the filter runs only when the request sends `message`. The array then holds the patched fields that were sent (`title`, `slug`, `status`, `scheduled_at`), `message`, and an emptied `message_rendered`. In both paths, what you return feeds the dirty check, and so decides whether `fluent_community/lesson/updated` fires.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$updateData` | `array` | On the full update: `title`, `status`, `meta`, and `message` when the request sent one. On PATCH: the sent fields plus `message`. |
| 2 | `$lesson` | `\FluentCommunity\Modules\Course\Model\CourseLesson` | The lesson before the new values are filled. |

**Return:** `array`: the attributes filled onto the model.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1211` | `$updateData` (mixed)<br>`$lesson` (CourseLesson) |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:1287` | `$lessonData` (mixed)<br>`$lesson` (CourseLesson) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lesson/update_data', function ($updateData, $lesson) {
    // Change $updateData here, using the other arguments if needed...
    return $updateData;
}, 10, 2);
```

**Related:** [`fluent_community/lesson/sanitize_meta`](#fluent-community-lesson-sanitize-meta) · [`fluent_community/lesson/updated`](/hooks/actions/courses#fluent-community-lesson-updated)

<a id="fluent-community-profile-courses-api-response"></a>

## `fluent_community/profile_courses_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the courses listed on a member's profile.

The list holds published courses in which the member has an active enrolment. The query leaves out secret courses unless the viewer is the profile owner or a community moderator, so the filter never receives them for other viewers. Enrolment and progress are computed for the profile owner, not the viewer. Each course passes through the by-reference `fluent_community/course` action first.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | One key, `courses`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:771` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_courses_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/course`](/hooks/actions/courses#fluent-community-course) · [`fluent_community/courses_api_response`](#fluent-community-courses-api-response)

<a id="fluent-community-question-types"></a>

## `fluent_community/question_types`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the list of quiz question types offered in the lesson editor.

The default list has nine types: `single_choice`, `multiple_choice`, `true_false`, `written_answer`, `fill_in_the_blank`, `ordering`, `matching`, `image_matching` and `rating_scale`. The list drives the editor only. It reaches the portal as `question_types` in the portal variables, and grading never reads it. The grader handles each type in its own code. Adding an entry here does not teach the grader a new type. Removing one does not stop a saved question of that type from being graded.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$types` | `array` | List of type maps, each with `value`, `label` and `description`. |

**Return:** The list of question types. Each is an array with `value`, `label` and `description` keys.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/QuizHelper.php:14` | `array (9 keys: [ 'value', [ 'value', [ 'value', …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/question_types', function ($types) {
    // Change $types here...
    return $types;
}, 10, 1);
```

**Related:** [`fluent_community/quiz/submitted`](/hooks/actions/courses#fluent-community-quiz-submitted)

<a id="fluent-community-quiz-exportable-result-row"></a>

## `fluent_community/quiz/exportable_result_row`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters one row of the course quiz-results export.

It runs once per quiz result in `GET /admin/courses/{course_id}/export/quiz-results`. A student has one result per quiz, which holds their latest attempt. The keys are column headings, not slugs: Student Name, Email, Username, Quiz, Score, Grade, Total Attempts and Submitted At. Adding a key adds a column. Email is empty unless the current user has the `list_users` capability. The export holds at most 5000 results.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$row` | `array` | Column heading => value map for one result. |
| 2 | `$result` | `\FluentCommunityPro\App\Modules\Quiz\QuizModel` | The result, with `xprofile`, `user` and `lesson` loaded. |
| 3 | `$courseId` | `int` | The course the export was requested for. |

**Return:** The row map to write to the export.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:442` | `array (8 keys: Student Name, Email, Username, …)` (array)<br>`$result` (mixed)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/quiz/exportable_result_row', function ($row, $result, $courseId) {
    // Change $row here, using the other arguments if needed...
    return $row;
}, 10, 3);
```

**Related:** [`fluent_community/quiz/exportable_result_rows`](#fluent-community-quiz-exportable-result-rows)

<a id="fluent-community-quiz-exportable-result-rows"></a>

## `fluent_community/quiz/exportable_result_rows`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the whole quiz-results export after every row is built.

It runs once, after `fluent_community/quiz/exportable_result_row` has run for each result. Use it to reorder, add or drop rows. Use the single-row filter to change one row.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The response payload. Its `results` key holds the list of rows. |
| 2 | `$results` | `\FluentCommunity\Framework\Database\Orm\Collection` | The `QuizModel` collection the rows were built from. |
| 3 | `$courseId` | `int` | The course the export was requested for. |

**Return:** The export payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/Http/Controllers/QuizController.php:454` | `[ 'results' => $rows, ]` (array)<br>`$results` (mixed)<br>`$courseId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/quiz/exportable_result_rows', function ($data, $results, $courseId) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/quiz/exportable_result_row`](#fluent-community-quiz-exportable-result-row)

<a id="fluent-community-quiz-send-graded-email"></a>

## `fluent_community/quiz/send_graded_email`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters whether a student gets the email that tells them their quiz was graded.

The in-app notification is created either way; this filter controls the email only. It runs only when a result leaves the pending state, so it never runs for a quiz graded automatically or for a regrade. The filter runs before the check for undeliverable addresses, so it also runs for those addresses. They get no email even when the filter returns `true`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$send` | `bool` | Whether to send the email. `true` by default. |
| 2 | `$result` | `\FluentCommunityPro\App\Modules\Quiz\QuizModel` | The graded result. |

**Return:** `bool`: `false` skips the email and keeps the notification.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Quiz/QuizGradedNotifier.php:70` | `true` (bool)<br>`$result` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/quiz/send_graded_email', function ($send, $result) {
    // Change $send here, using the other arguments if needed...
    return $send;
}, 10, 2);
```

**Related:** [`fluent_community/quiz/graded`](/hooks/actions/courses#fluent-community-quiz-graded)

<a id="fluent-community-section-update-data"></a>

## `fluent_community/section/update_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a section's attributes on save, and can reject the save.

By default only `title` and `status` are accepted. A scheduled course also accepts `scheduled_at`, and a structured course accepts `reactions_count`, the drip offset in days. A field the course type does not accept never reaches the filter. Return a `WP_Error` to stop the save; its messages go back to the caller. Pro uses this to refuse turning on a section email that has no release date or drip offset. Pro also writes the email subject and body into `meta`. When the email setting changes, Pro fires the init or unschedule notification action from inside this filter. Run at a later priority if you need the final array.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sectionData` | `array` | The accepted fields: `title`, `status`, and `scheduled_at` or `reactions_count`. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course the section belongs to. |
| 3 | `$section` | `\FluentCommunity\Modules\Course\Model\CourseTopic` | The section before the new values are filled. |
| 4 | `$requestData` | `array` | The full request payload, including any `meta` the form sent. |

**Return:** `array`: the attributes to fill onto the section. Return a `WP_Error` to reject the save with a message.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Course/Http/Controllers/CourseAdminController.php:959` | `$topicData` (mixed)<br>`$course` (Course)<br>`$topic` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/section/update_data', function ($sectionData, $course, $section, $requestData) {
    // Change $sectionData here, using the other arguments if needed...
    return $sectionData;
}, 10, 4);
```

**Related:** [`fluent_community/section/scheduled_at_updated`](/hooks/actions/courses#fluent-community-section-scheduled-at-updated) · [`fluent_community/section/reactions_count_updated`](/hooks/actions/courses#fluent-community-section-reactions-count-updated)

<a id="fluent-community-seo-course-offers"></a>

## `fluent_community/seo/course_offers`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:627` | `$offers` (mixed)<br>`$course` (Course)<br>`$isFree` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/course_offers', function ($offers, $course, $isFree) {
    // Change $offers here, using the other arguments if needed...
    return $offers;
}, 10, 3);
```

<a id="fluent-community-seo-course-workload"></a>

## `fluent_community/seo/course_workload`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:708` | `$this->courseWorkload($course)` (Course)<br>`$course` (Course) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/course_workload', function ($courseWorkload, $course) {
    // Change $courseWorkload here, using the other arguments if needed...
    return $courseWorkload;
}, 10, 2);
```

<a id="fluent-community-update-course-welcome-banner-settings"></a>

## `fluent_community/update_course_welcome_banner_settings`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters course welcome banner settings on save, just before they are stored.

It runs after the settings are sanitized. It also runs after each view's Markdown `description` has been rendered into `description_rendered`. A callback that rewrites `description` here must render `description_rendered` itself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | Sanitized banner settings keyed by view. |
| 2 | `$course` | `\FluentCommunity\Modules\Course\Model\Course` | The course. |

**Return:** The settings array to store.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:570` | `$settings` (mixed)<br>`$course` (Course) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/update_course_welcome_banner_settings', function ($settings, $course) {
    // Change $settings here, using the other arguments if needed...
    return $settings;
}, 10, 2);
```

**Related:** [`fluent_community/course/welcome_banner_updated`](/hooks/actions/courses#fluent-community-course-welcome-banner-updated)

