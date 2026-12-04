---
title: "Emails Actions"
description: "Emails action hooks for FluentCommunity."
---

# Emails Actions

5 unique action hooks currently map to this category, across 9 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community_send_daily_digest`](#fluent-community-send-daily-digest) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:752` |
| [`fluent_community_send_daily_digest_init`](#fluent-community-send-daily-digest-init) | Core | 1 | `fluent-community/app/Hooks/Handlers/Scheduler.php:72` |
| [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:93` |
| [`fluent_community/email_notify_users_everyone_tag`](#fluent-community-email-notify-users-everyone-tag) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:519` |
| [`fluent_community/space_feed/email_notify_sub_query`](#fluent-community-space-feed-email-notify-sub-query) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:86` |

<a id="fluent-community-send-daily-digest"></a>

## `fluent_community_send_daily_digest`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires when a batch of daily digest emails is due to be sent.

Not a once-per-day event. The scheduled `fluent_community_send_daily_digest_init` action fires it, and the core handler then walks recipients 100 at a time, re-scheduling this same action whenever it approaches its run-time budget — so it can fire many times for a single digest run. It takes no arguments; the handler tracks its position through the `last_digest_sent_user_id` option.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:752` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:22` | No parameters |

### Example

```php
add_action('fluent_community_send_daily_digest', function () {
}, 10, 0);
```

**Related:** [`fluent_community_scheduled_hour_jobs`](/hooks/actions/settings#fluent-community-scheduled-hour-jobs)

<a id="fluent-community-send-daily-digest-init"></a>

## `fluent_community_send_daily_digest_init`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Scheduled action that kicks off a digest run at the configured day and time.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Note the underscore-only naming. It is a one-shot Action Scheduler entry rather than a recurring one: the hourly maintenance job re-schedules the next occurrence, and unschedules it when digests are disabled globally and no member has opted in individually. Its only job is to fire `fluent_community_send_daily_digest`, which is where the batching happens, so hook that one for the actual send. It takes no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:72` | No parameters |

### Example

```php
add_action('fluent_community_send_daily_digest_init', function () {
}, 10, 0);
```

**Related:** [`fluent_community_send_daily_digest`](#fluent-community-send-daily-digest) · [`fluent_community_scheduled_hour_jobs`](/hooks/actions/settings#fluent-community-scheduled-hour-jobs)

<a id="fluent-community-email-notify-new-posts"></a>

## `fluent_community/email_notify_new_posts`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Action Scheduler task that emails a space's subscribers about one newly published post.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Scheduled two minutes after a space post is published, and only when the space actually has mail subscribers or the post mentions somebody. The handler walks recipients 60 at a time and re-schedules this same action when it runs out of time budget, tracking its position in the post's `_last_email_user_id` custom meta — so it fires repeatedly for one post. The single argument is the post ID, although the handler also accepts a `Feed` model because it calls itself recursively.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the post to notify about. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:93` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:217` | No parameters |

### Example

```php
add_action('fluent_community/email_notify_new_posts', function ($feedId) {
}, 10, 1);
```

**Related:** [`fluent_community/space_feed/created`](/hooks/actions/feeds#fluent-community-space-feed-created) · [`fluent_community/email_notify_users_everyone_tag`](#fluent-community-email-notify-users-everyone-tag)

<a id="fluent-community-email-notify-users-everyone-tag"></a>

## `fluent_community/email_notify_users_everyone_tag`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Action Scheduler task that broadcasts a post to every member of its space.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Queued five minutes after a space admin or moderator publishes a post carrying the everyone tag. It is the wide-reach path and it deliberately ignores per-space post subscriptions — the only opt-out honoured is a member having turned off mention mail. The handler pages through recipients and re-queues itself with the cursor in the second argument, so it fires many times for one post, and it bails immediately if the corresponding `space_feed/created` notification row cannot be found.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the post to broadcast. |
| 2 | `$lastSendUserId` | `int` | Highest recipient ID already mailed; 0 on the first batch. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:519` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:755` | No parameters |

### Example

```php
add_action('fluent_community/email_notify_users_everyone_tag', function ($feedId, $lastSendUserId) {
}, 10, 2);
```

**Related:** [`fluent_community/feed/scheduling_everyone_tag`](/hooks/actions/feeds#fluent-community-feed-scheduling-everyone-tag) · [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts)

<a id="fluent-community-space-feed-email-notify-sub-query"></a>

## `fluent_community/space_feed/email_notify_sub_query`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Passes the recipient sub-query for space post emails by reference so extra recipients can be added.

Fired with `do_action_ref_array()` from two places that must stay in step: the cheap `exists()` probe that decides whether to queue the mail job at all, and the batch job that actually selects recipients. Adding recipients in only one of them either mails nobody or probes wrongly, so always register a single callback for both. The query at this point is an `orWhere`-friendly inner group over `User`; the surrounding query additionally requires an active space membership and an active profile, which your added recipients cannot escape.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The recipient sub-query, passed by reference. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post being notified about. |
| 3 | `$space` | `\FluentCommunity\App\Models\Space` | The space the post belongs to. |
| 4 | `$types` | `array` | Notification type keys being matched, `np_by_member_mail` plus `np_by_admin_mail` when the author is a space admin or moderator. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:86` | `&$query` (mixed)<br>`$feed` (Feed)<br>`$space` (Space)<br>`$events` (mixed) |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:148` | `&$query` (mixed)<br>`$feed` (Feed)<br>`$space` (Space)<br>`$events` (mixed) |

### Example

```php
add_action('fluent_community/space_feed/email_notify_sub_query', function ($query, $feed, $space, $types) {
}, 10, 4);
```

**Related:** [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts)

