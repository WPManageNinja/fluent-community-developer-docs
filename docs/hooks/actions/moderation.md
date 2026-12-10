---
title: "Moderation Actions"
description: "Moderation action hooks for FluentCommunity."
---

# Moderation Actions

8 unique action hooks currently map to this category, across 19 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/{contentType}_report_added_async`](#fluent-community-contentType-report-added-async) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` |
| [`fluent_community/comment_report_added_async`](#fluent-community-comment-report-added-async) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` |
| [`fluent_community/content_flagged`](#fluent-community-content-flagged) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:236` |
| [`fluent_community/content_moderation/created`](#fluent-community-content-moderation-created) | <span class="pro-badge">PRO</span> | 7 | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:87` |
| [`fluent_community/post_report_added_async`](#fluent-community-post-report-added-async) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` |
| [`fluent_community/report/{status}`](#fluent-community-report-status) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/ModerationController.php:309` |
| [`fluent_community/report/after_delete`](#fluent-community-report-after-delete) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ModerationController.php:343` |
| [`fluent_community/report/before_delete`](#fluent-community-report-before-delete) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/ModerationController.php:339` |

<a id="fluent-community-contentType-report-added-async"></a>

## `fluent_community/{contentType}_report_added_async`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Schedules the two report notification tasks from one call site.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Pro's moderation handler schedules this with `as_schedule_single_action()` and builds the name from the report's `content_type`. The name is a placeholder. It only ever becomes `fluent_community/comment_report_added_async` or `fluent_community/post_report_added_async`, so hook one of those two. The handler queues the task to run at once, with the report ID and a starting user ID of 0.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reportId` | `int` | ID of the moderation record. |
| 2 | `$lastUserId` | `int` | The user ID to resume after. `0` on the first run. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/{contentType}_report_added_async', function ($reportId, $lastUserId) {
    // Your code here, with $reportId and $lastUserId...
}, 10, 2);
```

**Related:** [`fluent_community/post_report_added_async`](#fluent-community-post-report-added-async) · [`fluent_community/comment_report_added_async`](#fluent-community-comment-report-added-async)

<a id="fluent-community-comment-report-added-async"></a>

## `fluent_community/comment_report_added_async`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Runs as an Action Scheduler task that emails moderators about a reported or auto-flagged comment.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

::: info Resolved name
The source assembles this name at runtime from `fluent_community/{contentType}_report_added_async`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

It is the comment version of `fluent_community/post_report_added_async`. It batches, resumes and picks recipients in the same way. The email has a "Review the comment" button. Its link carries a `comment_id` query parameter so the portal scrolls to the comment. The task returns without sending if the report, the comment or its post has been deleted. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reportId` | `int` | ID of the moderation record. |
| 2 | `$lastUserId` | `int` | Resume point: this run mails only users with a higher ID. `0` the first time. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:667` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_report_added_async', function ($reportId, $lastUserId) {
    // Your code here, with $reportId and $lastUserId...
}, 10, 2);
```

**Related:** [`fluent_community/post_report_added_async`](#fluent-community-post-report-added-async)

<a id="fluent-community-content-flagged"></a>

## `fluent_community/content_flagged`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires when member reports push a post, comment or course review over the flag threshold and the plugin hides it.

The plugin reaches it only when content moderation is on and `flag_after_threshold` is above zero. The report must come from a member; auto-flag reports do not count. For a post or comment, the content must still be `published` and the report count must meet the threshold. When callbacks run, the content status is already `pending` and the report is marked `flagged`. For a flagged comment, the plugin has already lowered its post's comment count by one. For a course review, `CourseReviewService::holdOnReportThreshold()` hides an approved review and counts only open member reports. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$report` | `\FluentCommunityPro\App\Models\Moderation` | The moderation record that crossed the threshold. |
| 2 | `$content` | `mixed` | The flagged `Feed`, `Comment` or course review model, already saved as `pending`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:236` | `$report` (mixed)<br>`$held` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:266` | `$report` (mixed)<br>`$content` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/content_flagged', function ($report, $content) {
    // Your code here, with $report and $content...
}, 10, 2);
```

**Related:** [`fluent_community/content_moderation/created`](#fluent-community-content-moderation-created)

<a id="fluent-community-content-moderation-created"></a>

## `fluent_community/content_moderation/created`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 7
- **When it fires:** Fires when a moderation report is created against a post, comment or course review.

It covers member reports and automatic flags, such as profanity or first-post approval. An automatic flag has `meta.flagged_by = auto` and no `user_id`, so check those before you treat a report as sent by a person. The automatic flag paths also fire it when an edited post or comment is flagged again; then the existing auto report is updated, not created. Member reports pass a third argument: `post` or `comment` from the report endpoint, or `course_review` from the course review report. The automatic flag paths pass only two arguments. Pro attaches several handlers here, among them the threshold check that can fire `fluent_community/content_flagged`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$report` | `\FluentCommunityPro\App\Models\Moderation` | The stored moderation record. |
| 2 | `$content` | `mixed` | The reported `Feed`, `Comment` or course review model. |
| 3 | `$contentType` | `string` | `post`, `comment` or `course_review`. Optional: only member reports supply it. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:87` | `$report` (mixed)<br>`$feed` (Feed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:154` | `$report` (mixed)<br>`$comment` (Comment) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:542` | `$report` (mixed)<br>`$feed` (Feed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:601` | `$report` (mixed)<br>`$comment` (Comment) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:195` | `$report` (mixed)<br>`$content` (mixed)<br>`$data['content_type']` (array) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:312` | `$report` (mixed)<br>`$review` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:399` | `$report` (mixed)<br>`$review` (mixed)<br>`CourseReview::TYPE` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/content_moderation/created', function ($report, $content, $contentType) {
    // Your code here, with $report, $content and $contentType...
}, 10, 3);
```

**Related:** [`fluent_community/content_flagged`](#fluent-community-content-flagged) · [`fluent_community/report_reasons`](/hooks/filters/moderation#fluent-community-report-reasons)

<a id="fluent-community-post-report-added-async"></a>

## `fluent_community/post_report_added_async`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Runs as an Action Scheduler task that emails moderators about a reported or auto-flagged post.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

::: info Resolved name
The source assembles this name at runtime from `fluent_community/{contentType}_report_added_async`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

The handler queues it in the `fluent-community` group as soon as the report is created. If the send loop comes near its time limit, the task queues itself again. So it can fire several times for one report, and each run resumes after `$lastUserId`. Recipients are community admins and moderators, plus the admins of the post's space, all with an active profile. The handler skips the reporting user and undeliverable addresses. It returns without sending if the report or its post has been deleted. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reportId` | `int` | ID of the moderation record. |
| 2 | `$lastUserId` | `int` | Resume point: this run mails only users with a higher ID. `0` the first time. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:324` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModerationHandler.php:731` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/post_report_added_async', function ($reportId, $lastUserId) {
    // Your code here, with $reportId and $lastUserId...
}, 10, 2);
```

**Related:** [`fluent_community/comment_report_added_async`](#fluent-community-comment-report-added-async) · [`fluent_community/content_moderation/created`](#fluent-community-content-moderation-created)

<a id="fluent-community-report-status"></a>

## `fluent_community/report/{status}`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires after a moderator sets the status of a report.

The placeholder is one of `published`, `unpublished`, `pending`, `rejected`, `flagged` or `ignored`. The controller validates it before the update. For a post or comment, only `unpublished` unpublishes the content, and every other status publishes it. Pro listens on `fluent_community/report/unpublished` to record a strike against the author. The new status goes to every report filed against the same content, not only this one. When the plugin approves content that was held back, the normal creation hooks fire first. So a post can reach `fluent_community/feed/created` from here. Course review reports also fire it, with the review as the content. Hiding a review that is already hidden does not fire it. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$report` | `\FluentCommunityPro\App\Models\Moderation` | The moderation record, saved with the new status and with `updated_by` in its meta. |
| 2 | `$content` | `mixed` | The `Feed`, `Comment` or course review the report is about. It can be `null` if the content was deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:309` | `$report` (mixed)<br>`$content` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:478` | `$report` (mixed)<br>`$review` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/report/{status}', function ($report, $content) {
    // Your code here, with $report and $content...
}, 10, 2);
```

**Related:** [`fluent_community/report/before_delete`](#fluent-community-report-before-delete) · [`fluent_community/content_flagged`](#fluent-community-content-flagged)

<a id="fluent-community-report-after-delete"></a>

## `fluent_community/report/after_delete`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires right after a moderator deletes a moderation report.

The model instance is still in memory and you can read its attributes. The row is gone, so relations no longer resolve and nothing you save on it persists. The plugin deletes only this report; other reports filed against the same content stay. It also fires for course review reports, but only when the delete succeeds. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$report` | `\FluentCommunityPro\App\Models\Moderation` | The deleted report, still populated in memory. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:343` | `$report` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/report/after_delete', function ($report) {
    // Your code here, with $report...
}, 10, 1);
```

**Related:** [`fluent_community/report/before_delete`](#fluent-community-report-before-delete)

<a id="fluent-community-report-before-delete"></a>

## `fluent_community/report/before_delete`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Fires right before a moderator deletes a moderation report.

This is the last point where you can read the report and its relations. Deleting a report does not change the content it was filed against. For example, an unpublished post stays unpublished. For a course review report it fires inside the course lock, and only when the review is approved. Reports removed together with their post or comment do not fire it. Pro only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$report` | `\FluentCommunityPro\App\Models\Moderation` | The report about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:339` | `$report` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/CourseReviewService.php:772` | `$report` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/report/before_delete', function ($report) {
    // Your code here, with $report...
}, 10, 1);
```

**Related:** [`fluent_community/report/after_delete`](#fluent-community-report-after-delete)

