---
title: "Feeds Actions"
description: "Feeds action hooks for FluentCommunity."
---

# Feeds Actions

22 unique action hooks currently map to this category, across 41 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/check_rate_limit/create_post`](#fluent-community-check-rate-limit-create-post) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:293` |
| [`fluent_community/feed_mentioned`](#fluent-community-feed-mentioned) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:427` |
| [`fluent_community/feed_mentioned_user_ids`](#fluent-community-feed-mentioned-user-ids) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:706` |
| [`fluent_community/feed/before_deleted`](#fluent-community-feed-before-deleted) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:956` |
| [`fluent_community/feed/created`](#fluent-community-feed-created) | Core <span class="edition-note">(also fired by Pro)</span> | 5 | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:111` |
| [`fluent_community/feed/deleted`](#fluent-community-feed-deleted) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:959` |
| [`fluent_community/feed/just_created_type_{formContentType}`](#fluent-community-feed-just-created-type-formContentType) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:431` |
| [`fluent_community/feed/new_feed_{feed}`](#fluent-community-feed-new-feed-feed) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:465` |
| [`fluent_community/feed/react_added`](#fluent-community-feed-react-added) | Core | 1 | `fluent-community/app/Http/Controllers/ReactionController.php:218` |
| [`fluent_community/feed/react_removed`](#fluent-community-feed-react-removed) | Core | 1 | `fluent-community/app/Http/Controllers/ReactionController.php:162` |
| [`fluent_community/feed/rescheduled`](#fluent-community-feed-rescheduled) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:162` |
| [`fluent_community/feed/scheduled`](#fluent-community-feed-scheduled) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:453` |
| [`fluent_community/feed/scheduled_publish`](#fluent-community-feed-scheduled-publish) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:54` |
| [`fluent_community/feed/scheduling_everyone_tag`](#fluent-community-feed-scheduling-everyone-tag) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:752` |
| [`fluent_community/feed/updated`](#fluent-community-feed-updated) | Core | 2 | `fluent-community/app/Http/Controllers/FeedsController.php:738` |
| [`fluent_community/feed/updating_content_type_old_{existingContentType}`](#fluent-community-feed-updating-content-type-old-existingContentType) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:594` |
| [`fluent_community/feed/updating_content_type_old_document`](#fluent-community-feed-updating-content-type-old-document) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:594` |
| [`fluent_community/feeds_query`](#fluent-community-feeds-query) | Core | 3 | `fluent-community/app/Http/Controllers/FeedsController.php:125` |
| [`fluent_community/notify_profile_feed_new_post`](#fluent-community-notify-profile-feed-new-post) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/FollowHandler.php:210` |
| [`fluent_community/profile_feed/created`](#fluent-community-profile-feed-created) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:480` |
| [`fluent_community/space_feed/created`](#fluent-community-space-feed-created) | Core <span class="edition-note">(also fired by Pro)</span> | 5 | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:114` |
| [`fluent_community/space_feed/updated`](#fluent-community-space-feed-updated) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:740` |

<a id="fluent-community-check-rate-limit-create-post"></a>

## `fluent_community/check_rate_limit/create_post`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires twice while a post is created, so rate limiters can stop the request.

The first call is at the top of `FeedsController::store()`, before any validation or sanitizing. The second call is inside the database transaction, after a lock on the user and just before the duplicate check and the insert. So callbacks must give the same answer when they run twice. Core attaches `RateLimitHandler::maybeLimitPost()`. It throws when the author has reached the `fluent_community/rate_limit/posts_per_5_minutes` limit for the last five minutes. To refuse a post from here, throw an exception; the controller returns its message with HTTP 429. There is no return value. Site admins are exempt inside core's callback, not before the hook.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The logged-in author. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:293` | `$user` (User) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:403` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/check_rate_limit/create_post', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/rate_limit/posts_per_5_minutes`](/hooks/filters/feeds#fluent-community-rate-limit-posts-per-5-minutes) · [`fluent_community/check_rate_limit/create_comment`](/hooks/actions/comments#fluent-community-check-rate-limit-create-comment)

<a id="fluent-community-feed-mentioned"></a>

## `fluent_community/feed_mentioned`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires when a new post has @-mentions, with the mentioned user models.

`FeedsController::store()` and `FeedsHelper::createFeed()` fire it. In both, it fires right after the post row is saved and before media is attached, so `$feed->media` is not filled yet. It fires for any resulting status, including posts held as `pending` or `scheduled`. Editing a post to add a mention does not fire it. For the notification-side event, use `fluent_community/feed_mentioned_user_ids`. That one passes IDs, not models, and runs only when `fluent_community/feed/created` fires.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that was just saved. |
| 2 | `$users` | `array` | The mentioned `User` models found in the message body. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:427` | `$feed` (Feed)<br>`Arr::get($mentions, 'users')` (array) |
| Core | `fluent-community/app/Services/FeedsHelper.php:969` | `$feed` (Feed)<br>`$mentions['users']` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed_mentioned', function ($feed, $users) {
    // Your code here, with $feed and $users...
}, 10, 2);
```

**Related:** [`fluent_community/feed_mentioned_user_ids`](#fluent-community-feed-mentioned-user-ids) · [`fluent_community/feed/created`](#fluent-community-feed-created)

<a id="fluent-community-feed-mentioned-user-ids"></a>

## `fluent_community/feed_mentioned_user_ids`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires while mention notifications are built for a post that went live.

It runs from a `fluent_community/feed/created` listener. So unlike `fluent_community/feed_mentioned`, it only sees posts that fire that hook. It runs before the mention notification row is created. The IDs come from the post's `meta.mentioned_user_ids`. So they are the IDs recorded when the post was saved, not a new parse of the body.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that went live. |
| 2 | `$mentionedUserIds` | `array` | WordPress user IDs read from `meta.mentioned_user_ids`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:706` | `$feed` (Feed)<br>`$mentionedUserIds` (int[]) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed_mentioned_user_ids', function ($feed, $mentionedUserIds) {
    // Your code here, with $feed and $mentionedUserIds...
}, 10, 2);
```

**Related:** [`fluent_community/feed_mentioned`](#fluent-community-feed-mentioned)

<a id="fluent-community-feed-before-deleted"></a>

## `fluent_community/feed/before_deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires just before a post row is deleted, while its related rows can still be read.

This is the last point where you can still query the post's comments, reactions, activities, media and notifications. Core's `CleanupHandler` uses this point to delete those related rows. Pro's scheduler uses it to cancel a pending `fluent_community/feed/scheduled_publish` job. Besides the delete endpoint, two bulk jobs fire it for each post: space deletion (`SpaceDeletionService`) and the member content purge (`MemberContentPurgeService`). After the post is gone, `fluent_community/feed/deleted` fires with only the integer ID.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:956` | `$feed` (Feed) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:193` | `$feed` (Feed) |
| Core | `fluent-community/app/Services/SpaceDeletionService.php:101` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/before_deleted', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/media_deleted`](/hooks/actions/media#fluent-community-feed-media-deleted)

<a id="fluent-community-feed-created"></a>

## `fluent_community/feed/created`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 5
- **When it fires:** Fires after a post is saved and goes live, once its media is attached.

Core fires it from `FeedsController::store()` and `FeedsHelper::createFeed()`. Pro fires it again when a scheduled post goes live and when a moderator approves a held post. So a post can reach this hook by more than one path, but only once each time it goes live. On the `store()` path, posts saved as `published` or `unlisted` fire it. Posts saved as `scheduled`, `pending` or another status fire `fluent_community/feed/scheduled` or `fluent_community/feed/new_feed_{status}` instead. `FeedsHelper::createFeed()` fires it without checking the status. Core uses it to write the activity row and to send mention notifications.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The saved post, with media rows already linked. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:111` | `$feed` (Feed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:302` | `$content` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:100` | `$feed` (Feed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:475` | `$feed` (Feed) |
| Core | `fluent-community/app/Services/FeedsHelper.php:981` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/created', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/space_feed/created`](#fluent-community-space-feed-created) · [`fluent_community/feed/updated`](#fluent-community-feed-updated) · [`fluent_community/feed/before_deleted`](#fluent-community-feed-before-deleted)

<a id="fluent-community-feed-deleted"></a>

## `fluent_community/feed/deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Fires after a post row is deleted, with only its ID.

The model is gone at this point, so capture what you need in `fluent_community/feed/before_deleted`. Pro uses this hook to remove moderation reports filed against the post. The delete endpoint fires it. Space deletion (`SpaceDeletionService`) and the member content purge (`MemberContentPurgeService`) also fire it once for each post they delete.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the deleted post. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:959` | `$feed_id` (int) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:195` | `$feed->id` (int) |
| Core | `fluent-community/app/Services/SpaceDeletionService.php:103` | `$feed->id` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/deleted', function ($feedId) {
    // Your code here, with $feedId...
}, 10, 1);
```

**Related:** [`fluent_community/feed/before_deleted`](#fluent-community-feed-before-deleted)

<a id="fluent-community-feed-just-created-type-formContentType"></a>

## `fluent_community/feed/just_created_type_{formContentType}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires right after a post of a given content type is saved.

The suffix is the `content_type` value sent with the request. So the names in use are `fluent_community/feed/just_created_type_document` and `..._survey`. It fires only when the request has a non-empty `content_type`. It fires right after `fluent_community/feed_mentioned` and before media is attached. It also fires before the status branches, so a post held for moderation reaches it too. Pro's Document Library uses it to link uploaded documents to the new post.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that was just saved. |
| 2 | `$requestData` | `array` | The raw request payload, including the fields for that type. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:431` | `$feed` (Feed)<br>`$requestData` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/just_created_type_{formContentType}', function ($feed, $requestData) {
    // Your code here, with $feed and $requestData...
}, 10, 2);
```

**Related:** [`fluent_community/feed/new_feed_data_type_{formContentType}`](/hooks/filters/feeds#fluent-community-feed-new-feed-data-type-formContentType) · [`fluent_community/feed/updating_content_type_old_{existingContentType}`](#fluent-community-feed-updating-content-type-old-existingContentType)

<a id="fluent-community-feed-new-feed-feed"></a>

## `fluent_community/feed/new_feed_{feed}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires for a new post that did not go live; the suffix is the post status.

The real names are `fluent_community/feed/new_feed_pending`, `..._draft` and so on. It fires only when the saved status is neither `published` nor `unlisted`. It never fires for `scheduled`, because `fluent_community/feed/scheduled` handles that status earlier. In practice `pending` is the case in use: Pro's moderation handler listens on it to attach the flag record to a held post. Posts that go live fire `fluent_community/feed/created` instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The saved post, with its status that is not live. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:465` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/new_feed_{feed}', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/created`](#fluent-community-feed-created) · [`fluent_community/feed/scheduled`](#fluent-community-feed-scheduled)

<a id="fluent-community-feed-react-added"></a>

## `fluent_community/feed/react_added`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a like is stored on a post.

Only likes fire it. Bookmarks use the same endpoint but skip the counter update and the hook. The REST routes `POST /feeds/{id}/react` and `POST /feeds/{id}/reactions/toggle` both run `ReactionController::addOrRemovePostReact()`. So there is one call site, and a request fires the hook once. The reaction's `xprofile` relation is loaded before the hook runs.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$react` | `\FluentCommunity\App\Models\Reaction` | The stored reaction row, with `xprofile` loaded. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that was liked, with the increased count already saved. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:218` | `$react` (mixed)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/react_added', function ($react, $feed) {
    // Your code here, with $react and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/feed/react_removed`](#fluent-community-feed-react-removed) · [`fluent_community/comment/react_added`](/hooks/actions/comments#fluent-community-comment-react-added)

<a id="fluent-community-feed-react-removed"></a>

## `fluent_community/feed/react_removed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a like is removed from a post.

It passes the post only. The reaction row is already deleted, so you cannot tell from here which user removed the like. Bookmarks do not fire it, the same as on the add side. It fires only when this request deleted a row. The lower `reactions_count` is already saved, and the post's `updated_at` is unchanged.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post, with the lower count already saved. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ReactionController.php:162` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/react_removed', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/react_added`](#fluent-community-feed-react-added)

<a id="fluent-community-feed-rescheduled"></a>

## `fluent_community/feed/rescheduled`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after a scheduled post is moved to a new publish time.

It fires only for posts still in `scheduled` status, and only when the new time is more than 30 minutes from now. The Action Scheduler job has already been removed and queued again at the new UTC time. Publishing a scheduled post early does not fire this hook. That path fires `fluent_community/feed/created`, and `fluent_community/space_feed/created` for space posts.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The rescheduled post, with the new `scheduled_at` saved. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:162` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/rescheduled', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/scheduled_posts_api_response`](/hooks/filters/feeds#fluent-community-scheduled-posts-api-response)

<a id="fluent-community-feed-scheduled"></a>

## `fluent_community/feed/scheduled`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a new post is saved with the `scheduled` status.

The controller checks for it before the live and not-live branches. So a scheduled post fires neither `fluent_community/feed/created` nor `fluent_community/feed/new_feed_{status}`. Core does not publish the post later. Pro's `SchedulePostHandler` listens here and queues `fluent_community/feed/scheduled_publish` for the scheduled time. `fluent_community/feed/created` runs when that job publishes the post. Without Pro, the post stays scheduled.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The scheduled post; `scheduled_at` is set. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:453` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/scheduled', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/scheduled_publish`](#fluent-community-feed-scheduled-publish) · [`fluent_community/feed/created`](#fluent-community-feed-created)

<a id="fluent-community-feed-scheduled-publish"></a>

## `fluent_community/feed/scheduled_publish`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Action Scheduler job that publishes one scheduled post when its time comes.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Pro only. Pro queues it in the `fluent-community` group with the post ID as its only argument. Pro removes it when the post is rescheduled, published early or deleted, so each post has at most one pending job. The handler sets the status to `published` and fires `fluent_community/feed/created`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the post to publish. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:54` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:160` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/scheduled_publish', function ($feedId) {
    // Your code here, with $feedId...
}, 10, 1);
```

**Related:** [`fluent_community/feed/scheduled`](#fluent-community-feed-scheduled)

<a id="fluent-community-feed-scheduling-everyone-tag"></a>

## `fluent_community/feed/scheduling_everyone_tag`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires just before the announcement email for a space post is queued.

It fires only for a space post with `meta.send_announcement_email` set to `yes`, when announcement emails are turned on. The author must also be an admin or moderator of the space. Core uses it as a marker more than an event. `EmailNotificationHandler` calls `did_action()` on it and then skips the normal per-subscriber post email. So the post is not emailed twice. Right after the hook, core schedules `fluent_community/email_notify_users_everyone_tag` for five minutes later.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that sends the announcement. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:752` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/scheduling_everyone_tag', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/email_notify_users_everyone_tag`](/hooks/actions/emails#fluent-community-email-notify-users-everyone-tag) · [`fluent_community/email_notify_new_posts`](/hooks/actions/emails#fluent-community-email-notify-new-posts)

<a id="fluent-community-feed-updated"></a>

## `fluent_community/feed/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after an existing post is saved with at least one changed column.

It does not fire when the save changed no attributes, so an edit that changes nothing is silent. The two call sites pass different change sets. The full editor in `FeedsController::update()` can change any column. `patchFeed()` changes only `is_sticky`, `priority`, `comments_disabled`, and `status` for the list/unlist toggle. Media and topic changes are saved before the hook runs, but `$dirty` does not show them.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post after saving. |
| 2 | `$dirty` | `array` | The changed attributes, keyed by column name, as `getDirty()` returned them. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:738` | `$existingFeed` (Feed)<br>`$dirty` (mixed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:816` | `$feed` (Feed)<br>`$dirty` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/updated', function ($feed, $dirty) {
    // Your code here, with $feed and $dirty...
}, 10, 2);
```

**Related:** [`fluent_community/feed/created`](#fluent-community-feed-created)

<a id="fluent-community-feed-updating-content-type-old-existingContentType"></a>

## `fluent_community/feed/updating_content_type_old_{existingContentType}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an edit changes a post's content type; the suffix is the old type.

For example, a document post changed back to text fires `fluent_community/feed/updating_content_type_old_document`. The controller compares the request's `content_type` with the stored type as strings. So a request without `content_type` also fires it, with an empty `$newContentType`, unless the stored type is empty too. It runs before the post is saved. So a callback can clean up the old type's attachments while they are still linked. Pro's Document Library does that. Nothing fires for the new type; use `fluent_community/feed/update_feed_data_type_{newContentType}` for that side.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$existingFeed` | `\FluentCommunity\App\Models\Feed` | The post as it is stored, before the update. |
| 2 | `$newContentType` | `string` | The content type it changes to. |
| 3 | `$requestData` | `array` | The raw request payload. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:594` | `$existingFeed` (Feed)<br>`$newContentType` (mixed)<br>`$requestData` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/updating_content_type_old_{existingContentType}', function ($existingFeed, $newContentType, $requestData) {
    // Your code here, with $existingFeed, $newContentType and $requestData...
}, 10, 3);
```

**Related:** [`fluent_community/feed/update_feed_data_type_{filterType}`](/hooks/filters/feeds#fluent-community-feed-update-feed-data-type-filterType)

<a id="fluent-community-feed-updating-content-type-old-document"></a>

## `fluent_community/feed/updating_content_type_old_document`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1

::: info Resolved name
The source assembles this name at runtime from `fluent_community/feed/updating_content_type_old_{existingContentType}`. This
is the concrete name to hook; the pattern is documented under that placeholder.
:::

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:594` | `$existingFeed` (Feed)<br>`$newContentType` (mixed)<br>`$requestData` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feed/updating_content_type_old_document', function ($existingFeed, $newContentType, $requestData) {
    // Your code here, with $existingFeed, $newContentType and $requestData...
}, 10, 3);
```

<a id="fluent-community-feeds-query"></a>

## `fluent_community/feeds_query`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Passes the main feed list query by reference, so callbacks can narrow it before paging.

Core fires it with `do_action_ref_array()`. Declare the first parameter as `&$query` and change it in place; returning a builder does nothing. It runs after search, topic, status, space, author and access scoping. It runs right before `limit()` and `offset()`. So it is the right place to add joins or more `where` clauses, but not to change the page size. `$queryArgs` holds the resolved context with empty values removed. It always holds `is_main_query`, which is true when no space, user or search is set. The global search (`PostSearchProvider`) also fires it. There, `$queryArgs['is_global_search']` is true, and the request array holds only `search`, `order_by_type` and `space`. Pro uses this hook for block lists and the "Following" sort. The Community Posts block fires it too, but only when it renders for the logged-in member (its default). There the request array is empty and `$queryArgs` holds only `is_main_query => true`. A block set to show what logged-out visitors see does not fire it, because that render must look the same for everyone.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The Feed query, passed by reference. |
| 2 | `$requestData` | `array` | The full request parameters. |
| 3 | `$queryArgs` | `array` | Resolved context: `per_page`, `page`, optional `space_slug`, `user_id`, `search`, `selected_topic`, and `is_main_query`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:125` | `&$feedsQuery` (mixed)<br>`$request->all()` (array)<br>`$queryArgs` (mixed) |
| Core | `fluent-community/app/Services/Search/Providers/PostSearchProvider.php:83` | `&$feedsQuery` (mixed)<br>`$requestData` (array)<br>`$queryArgs` (mixed) |
| Core | `fluent-community/Modules/ContentBlocks/Renderers/PostsBlock.php:108` | `&$query` (mixed)<br>`[]` (array)<br>`[ 'is_main_query' => true ]` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/feeds_query', function ($query, $requestData, $queryArgs) {
    // Your code here, with $query, $requestData and $queryArgs...
}, 10, 3);
```

**Related:** [`fluent_community/feeds_api_response`](/hooks/filters/feeds#fluent-community-feeds-api-response)

<a id="fluent-community-notify-profile-feed-new-post"></a>

## `fluent_community/notify_profile_feed_new_post`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Action Scheduler job that emails a member's followers about a new profile post.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Pro only, part of the Followers module. The `fluent_community/profile_feed/created` listener schedules it two minutes after a profile post goes live. The handler queues it again for each batch, so it fires more than once for an author with many followers. The second argument is the position in the follower list; it is 0 on the first run.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the profile post. |
| 2 | `$lastUserId` | `int` | Highest follower ID already emailed; 0 on the first batch. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/FollowHandler.php:210` | No parameters |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/FollowHandler.php:292` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/notify_profile_feed_new_post', function ($feedId, $lastUserId) {
    // Your code here, with $feedId and $lastUserId...
}, 10, 2);
```

**Related:** [`fluent_community/profile_feed/created`](#fluent-community-profile-feed-created)

<a id="fluent-community-profile-feed-created"></a>

## `fluent_community/profile_feed/created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after `fluent_community/feed/created` for a new post with no space.

It fires right after `fluent_community/feed/created` when `$feed->space_id` is empty. Unlike `fluent_community/space_feed/created`, only `FeedsController::store()` fires it. So a profile post created in code through `FeedsHelper::createFeed()` fires only the generic hook. Pro's Followers module sends the follower email from it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that went live; `space_id` is empty. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:480` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/profile_feed/created', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/space_feed/created`](#fluent-community-space-feed-created) · [`fluent_community/feed/created`](#fluent-community-feed-created)

<a id="fluent-community-space-feed-created"></a>

## `fluent_community/space_feed/created`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 5
- **When it fires:** Fires after `fluent_community/feed/created` for a new post in a space.

It always fires right after `fluent_community/feed/created`, and only when `$feed->space_id` is set. On the controller path, a profile post fires `fluent_community/profile_feed/created` instead. Use it when your callback would otherwise check `$feed->space_id`. Core sends the space email notification from it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post that went live; `space_id` is always set. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/SchedulePostHandler.php:114` | `$feed` (Feed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:304` | `$content` (mixed) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/SchedulePostsController.php:103` | `$feed` (Feed) |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:478` | `$feed` (Feed) |
| Core | `fluent-community/app/Services/FeedsHelper.php:984` | `$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_feed/created', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/created`](#fluent-community-feed-created)

<a id="fluent-community-space-feed-updated"></a>

## `fluent_community/space_feed/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after `fluent_community/feed/updated` for an edited post in a space.

It fires right after `fluent_community/feed/updated` when the edited post belongs to a space. Only the full editor endpoint fires it. `patchFeed()`, which changes sticky, priority, comment locking and the list/unlist status, fires only the generic hook. It passes no change set. Read `getChanges()` from the model, or listen to the generic hook if you need the dirty map.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post after saving; `space_id` is set. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:740` | `$existingFeed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_feed/updated', function ($feed) {
    // Your code here, with $feed...
}, 10, 1);
```

**Related:** [`fluent_community/feed/updated`](#fluent-community-feed-updated) · [`fluent_community/space_feed/created`](#fluent-community-space-feed-created)

