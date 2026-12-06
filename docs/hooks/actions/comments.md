---
title: "Comments Actions"
description: "Comments action hooks for FluentCommunity."
---

# Comments Actions

19 unique action hooks currently map to this category, across 31 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/before_comment_create`](#fluent-community-before-comment-create) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:128` |
| [`fluent_community/before_comment_delete`](#fluent-community-before-comment-delete) | Core | 2 | `fluent-community/app/Http/Controllers/CommentsController.php:601` |
| [`fluent_community/check_rate_limit/create_comment`](#fluent-community-check-rate-limit-create-comment) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:141` |
| [`fluent_community/comment_added`](#fluent-community-comment-added) | Core <span class="edition-note">(also fired by Pro)</span> | 2 | `fluent-community-pro/app/Http/Controllers/ModerationController.php:300` |
| [`fluent_community/comment_added_{feed}`](#fluent-community-comment-added-feed) | Core <span class="edition-note">(also fired by Pro)</span> | 2 | `fluent-community-pro/app/Http/Controllers/ModerationController.php:299` |
| [`fluent_community/comment_added_async`](#fluent-community-comment-added-async) | Core | 4 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:238` |
| [`fluent_community/comment_deleted`](#fluent-community-comment-deleted) | Core | 2 | `fluent-community/app/Http/Controllers/CommentsController.php:616` |
| [`fluent_community/comment_deleted_{feed}`](#fluent-community-comment-deleted-feed) | Core | 2 | `fluent-community/app/Http/Controllers/CommentsController.php:615` |
| [`fluent_community/comment_updated`](#fluent-community-comment-updated) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:327` |
| [`fluent_community/comment_updated_{feed}`](#fluent-community-comment-updated-feed) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:328` |
| [`fluent_community/comment/media_deleted`](#fluent-community-comment-media-deleted) | Core | 3 | `fluent-community/app/Http/Controllers/CommentsController.php:321` |
| [`fluent_community/comment/new_comment_{comment}`](#fluent-community-comment-new-comment-comment) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:199` |
| [`fluent_community/comment/react_added`](#fluent-community-comment-react-added) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:685` |
| [`fluent_community/comment/react_removed`](#fluent-community-comment-react-removed) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:698` |
| [`fluent_community/comment/updated`](#fluent-community-comment-updated) | Core | 1 | `fluent-community/app/Http/Controllers/CommentsController.php:385` |
| [`fluent_community/notification/comment/notifed_to_author`](#fluent-community-notification-comment-notifed-to-author) | Core | 2 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:363` |
| [`fluent_community/notification/comment/notifed_to_mentions`](#fluent-community-notification-comment-notifed-to-mentions) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:581` |
| [`fluent_community/notification/comment/notifed_to_other_users`](#fluent-community-notification-comment-notifed-to-other-users) | Core | 1 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:546` |
| [`fluent_community/notification/comment/notifed_to_thread_commetenter`](#fluent-community-notification-comment-notifed-to-thread-commetenter) | Core | 2 | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:651` |

<a id="fluent-community-before-comment-create"></a>

## `fluent_community/before_comment_create`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires with the prepared comment attributes just before the row is inserted.

It is read-only: the attributes are passed by value, so changing them does nothing. The filter on the next line, `fluent_community/comment/comment_data`, can change them. Everything is resolved at this point: rendered HTML, media, `parent_id` for replies, `is_admin` and `meta.mentioned_user_ids`. So it is a good place to log for validation, or to throw to stop the request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentData` | `array` | The attributes the comment will be created with. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being commented on. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:128` | `$commentData` (mixed)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_comment_create', function ($commentData, $feed) {
    // Your code here, with $commentData and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment/comment_data`](/hooks/filters/comments#fluent-community-comment-comment-data) · [`fluent_community/comment_added`](#fluent-community-comment-added)

<a id="fluent-community-before-comment-delete"></a>

## `fluent_community/before_comment_delete`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires just before a comment row is deleted, while the comment and its related rows can still be read.

It is the only place to capture a comment before it is gone, because `fluent_community/comment_deleted` gets only the ID. Attached media is reported separately through `fluent_community/comment/media_deleted`, right after this hook. The post's comment count is counted again after the delete. So the count on `$comment->post` is still the old value here. The delete endpoint fires it, and so does the member content purge (`MemberContentPurgeService`).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:601` | `$comment` (Comment) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:258` | `$comment` (Comment) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_comment_delete', function ($comment) {
    // Your code here, with $comment...
}, 10, 1);
```

**Related:** [`fluent_community/comment_deleted`](#fluent-community-comment-deleted) · [`fluent_community/comment/media_deleted`](#fluent-community-comment-media-deleted)

<a id="fluent-community-check-rate-limit-create-comment"></a>

## `fluent_community/check_rate_limit/create_comment`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires while a comment is created, so rate limiters can stop the request.

It fires inside the database transaction, after a lock on the user. At this point the comment text is validated and the target post is loaded, but only the user is passed. It runs just before the duplicate check and the insert. Core attaches `RateLimitHandler::maybeLimitComment()`. It throws when the member has reached the `fluent_community/rate_limit/comments_per_minute` limit for the last 60 seconds. To refuse a comment, throw an exception; the controller returns its message with HTTP 429. There is no return value.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$user` | `\FluentCommunity\App\Models\User` | The logged-in commenter. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:141` | `$user` (User) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/check_rate_limit/create_comment', function ($user) {
    // Your code here, with $user...
}, 10, 1);
```

**Related:** [`fluent_community/rate_limit/comments_per_minute`](/hooks/filters/comments#fluent-community-rate-limit-comments-per-minute) · [`fluent_community/check_rate_limit/create_post`](/hooks/actions/feeds#fluent-community-check-rate-limit-create-post)

<a id="fluent-community-comment-added"></a>

## `fluent_community/comment_added`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 2
- **When it fires:** Fires after a published comment or reply is stored and its media attached.

Comments held for moderation never reach it; they fire `fluent_community/comment/new_comment_{status}` instead. A post-type version, `fluent_community/comment_added_{feed->type}`, fires right before it. So if you listen to both, you handle the same comment twice. Only `CommentsController::store()` passes the third argument. The Pro moderation-approval path passes only two.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The stored comment, with relations loaded. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |
| 3 | `$mentionedUsers` | `array` | Mentioned user models found in the comment body. Optional; missing on the moderation-approval path. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:300` | `$content` (mixed)<br>`$feed` (Feed) |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:210` | `$comment` (Comment)<br>`$feed` (Feed)<br>`Arr::get($mentions, 'users', [])` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_added', function ($comment, $feed, $mentionedUsers) {
    // Your code here, with $comment, $feed and $mentionedUsers...
}, 10, 3);
```

**Related:** [`fluent_community/comment_updated`](#fluent-community-comment-updated) · [`fluent_community/comment_deleted`](#fluent-community-comment-deleted)

<a id="fluent-community-comment-added-feed"></a>

## `fluent_community/comment_added_{feed}`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 2
- **When it fires:** Fires for a new published comment, with the parent post's type as the suffix.

The suffix is `$feed->type`. So the names in use are `fluent_community/comment_added_text` for normal posts and `fluent_community/comment_added_course_lesson` for course lessons. It fires right before the generic `fluent_community/comment_added`, so if you listen to both, you handle the same comment twice. Pro fires it again from the moderation-approval path when a held comment is published.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The stored comment, with relations loaded. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post or lesson the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ModerationController.php:299` | `$content` (mixed)<br>`$feed` (Feed) |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:209` | `$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_added_{feed}', function ($comment, $feed) {
    // Your code here, with $comment and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_added`](#fluent-community-comment-added)

<a id="fluent-community-comment-added-async"></a>

## `fluent_community/comment_added_async`

- **Type:** action
- **Edition:** Core
- **Call sites:** 4
- **When it fires:** Action Scheduler job that sends the comment notification emails for one comment.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

`EmailNotificationHandler::handleNewCommentEvent()` queues it to run at once in three cases: the comment mentions someone, the post author wants comment email, or a reply-thread participant wants reply email. When the handler nears its time limit, it queues the same action again. It passes the last notified user ID as the position. So it fires many times for a busy thread.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentId` | `int` | ID of the comment to send notifications for. |
| 2 | `$lastUserId` | `int` | Highest recipient ID already emailed; 0 on the first batch. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:238` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:252` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:267` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:386` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_added_async', function ($commentId, $lastUserId) {
    // Your code here, with $commentId and $lastUserId...
}, 10, 2);
```

**Related:** [`fluent_community/comment_added`](#fluent-community-comment-added) · [`fluent_community/email_notify_new_posts`](/hooks/actions/emails#fluent-community-email-notify-new-posts)

<a id="fluent-community-comment-deleted"></a>

## `fluent_community/comment_deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after a comment row is deleted and the post's comment count is counted again.

The first argument is the comment ID, not a model. The row is already gone when the hook runs. So capture what you need from the comment earlier, in `fluent_community/before_comment_delete`. Attached media is reported earlier through `fluent_community/comment/media_deleted`. The delete endpoint fires it, and so does the member content purge (`MemberContentPurgeService`).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentId` | `int` | ID of the deleted comment. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belonged to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:616` | `$commentId` (int)<br>`$feed` (Feed) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:277` | `$commentId` (int)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_deleted', function ($commentId, $feed) {
    // Your code here, with $commentId and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_added`](#fluent-community-comment-added)

<a id="fluent-community-comment-deleted-feed"></a>

## `fluent_community/comment_deleted_{feed}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after a comment is deleted, with the parent post's type as the suffix.

The suffix is `$feed->type`. It fires right before the generic hook, so both run for every delete. As with the generic hook, the first argument is an ID, not a model, because the row is already gone. The post's `comments_count` is already counted again and saved, and `updated_at` is unchanged.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$commentId` | `int` | ID of the deleted comment. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belonged to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:615` | `$commentId` (int)<br>`$feed` (Feed) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:276` | `$commentId` (int)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_deleted_{feed}', function ($commentId, $feed) {
    // Your code here, with $commentId and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_deleted`](#fluent-community-comment-deleted) · [`fluent_community/before_comment_delete`](#fluent-community-before-comment-delete)

<a id="fluent-community-comment-updated"></a>

## `fluent_community/comment_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after an edited comment is saved, if the save changed something.

It fires only when the comment has changed attributes, so an edit that changes nothing is silent. Media attached to the comment is updated first. Media that the edit dropped is reported separately through `fluent_community/comment/media_deleted`. The post-type version, `fluent_community/comment_updated_{feed->type}`, fires right after this one.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment after saving, with relations loaded. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:327` | `$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_updated', function ($comment, $feed) {
    // Your code here, with $comment and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_added`](#fluent-community-comment-added)

<a id="fluent-community-comment-updated-feed"></a>

## `fluent_community/comment_updated_{feed}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after an edited comment is saved, with the parent post's type as the suffix.

The suffix is `$feed->type`. It fires right after the generic hook, under the same changed-attributes check. So an edit that changed nothing fires neither hook. Media that the edit dropped is already reported through `fluent_community/comment/media_deleted`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment after saving, with relations loaded. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:328` | `$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment_updated_{feed}', function ($comment, $feed) {
    // Your code here, with $comment and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_updated`](#fluent-community-comment-updated)

<a id="fluent-community-comment-media-deleted"></a>

## `fluent_community/comment/media_deleted`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Asks for media attached to a comment to be detached and cleaned up.

It is a request to clean up, not a report that a delete happened. Core's `CleanupHandler::queueMediaDelete()` deletes local media and deactivates remote media. The call sites pass different things. Editing a comment passes only the media rows that the edit dropped. Deleting a comment, by the endpoint or the member content purge, passes the whole `media` relation. It does not fire when an edit drops no media.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$media` | `\FluentCommunity\Framework\Database\Orm\Collection` | The `Media` rows to clean up. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:321` | `$otherMedias` (mixed) |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:604` | `$comment->media` (Comment) |
| Core | `fluent-community/app/Services/MemberContentPurgeService.php:261` | `$comment->media` (Comment) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment/media_deleted', function ($media) {
    // Your code here, with $media...
}, 10, 1);
```

**Related:** [`fluent_community/feed/media_deleted`](/hooks/actions/media#fluent-community-feed-media-deleted) · [`fluent_community/handle_remove_bulk_media`](/hooks/filters/media#fluent-community-handle-remove-bulk-media)

<a id="fluent-community-comment-new-comment-comment"></a>

## `fluent_community/comment/new_comment_{comment}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires for a new comment that was not published; the suffix is the comment status.

In practice the name in use is `fluent_community/comment/new_comment_pending`. It fires when moderation holds a comment back. Pro listens there to attach the flag record. A held comment fires neither `fluent_community/comment_added` nor its post-type version. So if you count comments, handle this case too.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The stored comment, with its status that is not published. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:199` | `$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment/new_comment_{comment}', function ($comment, $feed) {
    // Your code here, with $comment and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment_added`](#fluent-community-comment-added) · [`fluent_community/comment/new_comment_response`](/hooks/filters/comments#fluent-community-comment-new-comment-response)

<a id="fluent-community-comment-react-added"></a>

## `fluent_community/comment/react_added`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member likes a comment.

It fires only when `wasRecentlyCreated` is true. So sending the same like again does nothing and does not fire it again. The comment's higher `reactions_count` is already saved. Comment reactions have no type: unlike post reactions, there is no bookmark version. Core uses it to create the reply-liked notification.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$reaction` | `\FluentCommunity\App\Models\Reaction` | The stored reaction row. |
| 2 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment that was liked. |
| 3 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:685` | `$reaction` (mixed)<br>`$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment/react_added', function ($reaction, $comment, $feed) {
    // Your code here, with $reaction, $comment and $feed...
}, 10, 3);
```

**Related:** [`fluent_community/comment/react_removed`](#fluent-community-comment-react-removed) · [`fluent_community/feed/react_added`](/hooks/actions/feeds#fluent-community-feed-react-added)

<a id="fluent-community-comment-react-removed"></a>

## `fluent_community/comment/react_removed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a member removes a like from a comment.

It fires only when a row was actually deleted, so removing a like that does not exist is silent. The reaction is gone at this point. Unlike the add side, no reaction model is passed, so the arguments do not tell you which user acted.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment, with the lower count already saved. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the comment belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:698` | `$comment` (Comment)<br>`$feed` (Feed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment/react_removed', function ($comment, $feed) {
    // Your code here, with $comment and $feed...
}, 10, 2);
```

**Related:** [`fluent_community/comment/react_added`](#fluent-community-comment-react-added)

<a id="fluent-community-comment-updated"></a>

## `fluent_community/comment/updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a comment is changed through the moderator patch endpoint.

It is a different event from `fluent_community/comment_updated`, which covers an author's edits to the body. This one runs only for the pin toggle. The patch endpoint accepts only `is_sticky`, needs moderator or admin rights, and refuses to pin a reply. Pinning a comment first unpins every other comment on the post. Those bulk unpins do not fire the hook.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$comment` | `\FluentCommunity\App\Models\Comment` | The comment after saving. |
| 2 | `$dirty` | `array` | The changed attributes as `getDirty()` returned them; in practice only `is_sticky`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/CommentsController.php:385` | `$comment` (Comment)<br>`$dirty` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/comment/updated', function ($comment, $dirty) {
    // Your code here, with $comment and $dirty...
}, 10, 2);
```

**Related:** [`fluent_community/comment_updated`](#fluent-community-comment-updated) · [`fluent_community/comment/patch_comment_response`](/hooks/filters/comments#fluent-community-comment-patch-comment-response)

<a id="fluent-community-notification-comment-notifed-to-author"></a>

## `fluent_community/notification/comment/notifed_to_author`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after the post author gets a notification about a new comment.

It passes one associative array, not separate arguments. All four `notification/comment/*` hooks share this shape. `key` repeats the hook name, so one callback can serve several hooks. It does not fire when the commenter is the author. It also does not fire when the comment @-mentions the author; `fluent_community/notification/comment/notifed_to_mentions` covers them instead. `created` is true for a new notification row. It is false when an existing row was updated and marked unread again. The bundled push notification module listens here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$eventData` | `array` | Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`, `created`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:363` | `array (6 keys: user_ids, notification, key, …)` (array) |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:389` | `array (6 keys: user_ids, notification, comment, …)` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/notification/comment/notifed_to_author', function ($eventData) {
    // Your code here, with $eventData...
}, 10, 1);
```

**Related:** [`fluent_community/notification/comment/notifed_to_mentions`](#fluent-community-notification-comment-notifed-to-mentions) · [`fluent_community/notification/comment/notifed_to_thread_commetenter`](#fluent-community-notification-comment-notifed-to-thread-commetenter)

<a id="fluent-community-notification-comment-notifed-to-mentions"></a>

## `fluent_community/notification/comment/notifed_to_mentions`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after the users @-mentioned in a comment get a notification.

It runs for top-level comments and for replies. It always creates a new notification and never updates an old one, so the payload has no `created` key. It runs after the author notification and before the thread and other-participant notifications. The author step skips a mentioned author, and the other lists remove mentioned users. So a mentioned reader gets exactly one notification.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$eventData` | `array` | Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:581` | `array (5 keys: user_ids, notification, key, …)` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/notification/comment/notifed_to_mentions', function ($eventData) {
    // Your code here, with $eventData...
}, 10, 1);
```

**Related:** [`fluent_community/notification/comment/notifed_to_author`](#fluent-community-notification-comment-notifed-to-author)

<a id="fluent-community-notification-comment-notifed-to-other-users"></a>

## `fluent_community/notification/comment/notifed_to_other_users`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after other participants on a post get a notification about a new top-level comment.

This one differs from the other three. Its `notification` value is the raw attribute array used as a template, not a `Notification` model, because core creates a separate row for each recipient. So code that reads `$notification->content` fails here. It runs only for top-level comments, never for replies. `user_ids` combines newly notified users with subscribers of existing notifications that were updated. The bundled push notification module listens here too and handles the array form.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$eventData` | `array` | Keys: `user_ids`, `key`, `notification` (a plain attribute array, not a model), `comment`, `feed`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:546` | `array (5 keys: user_ids, key, notification, …)` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/notification/comment/notifed_to_other_users', function ($eventData) {
    // Your code here, with $eventData...
}, 10, 1);
```

**Related:** [`fluent_community/notification/comment/notifed_to_author`](#fluent-community-notification-comment-notifed-to-author)

<a id="fluent-community-notification-comment-notifed-to-thread-commetenter"></a>

## `fluent_community/notification/comment/notifed_to_thread_commetenter`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires after participants in a reply thread get a notification about a new reply.

The hook name has a spelling mistake. It is part of the public API, so this page uses the name as written. It runs only for replies, that is, comments with a `parent_id`. There are two call sites. One updates an existing `child_comment_added` notification and marks it unread again. The other creates a new one. Neither passes a `created` key. To tell them apart, check `$notification->wasRecentlyCreated`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$eventData` | `array` | Keys: `user_ids`, `notification` (a `Notification` model), `key`, `comment`, `feed`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:651` | `array (5 keys: user_ids, notification, key, …)` (array) |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:688` | `array (5 keys: user_ids, notification, key, …)` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/notification/comment/notifed_to_thread_commetenter', function ($eventData) {
    // Your code here, with $eventData...
}, 10, 1);
```

**Related:** [`fluent_community/notification/comment/notifed_to_author`](#fluent-community-notification-comment-notifed-to-author)

