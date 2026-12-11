---
title: "Emails Actions"
description: "Emails action hooks for FluentCommunity."
---

# Emails Actions

5 unique action hooks currently map to this category, across 9 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community_send_daily_digest`](#fluent-community-send-daily-digest) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:781` |
| [`fluent_community_send_daily_digest_init`](#fluent-community-send-daily-digest-init) | Core | 1 | `fluent-community/app/Hooks/Handlers/Scheduler.php:72` |
| [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:93` |
| [`fluent_community/email_notify_users_everyone_tag`](#fluent-community-email-notify-users-everyone-tag) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:495` |
| [`fluent_community/space_feed/email_notify_sub_query`](#fluent-community-space-feed-email-notify-sub-query) | Core | 2 | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:86` |

<a id="fluent-community-send-daily-digest"></a>

## `fluent_community_send_daily_digest`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires when a batch of digest emails is due to be sent.

It does not fire once per day. The scheduled `fluent_community_send_daily_digest_init` action fires it. The core handler sends only on the configured digest day, and only once per day, so the digest is weekly despite the name. It mails 100 members per batch and tracks its position in the `last_digest_sent_user_id` option. When it nears its run-time budget, it schedules this same action again. It can therefore fire many times for one digest run. It takes no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:781` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:22` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community_send_daily_digest', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community_scheduled_hour_jobs`](/hooks/actions/settings#fluent-community-scheduled-hour-jobs)

<a id="fluent-community-send-daily-digest-init"></a>

## `fluent_community_send_daily_digest_init`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Scheduled action that starts a digest run at the configured day and time.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

The hook name has no slash. It is a one-shot Action Scheduler entry, not a recurring one. The hourly maintenance job schedules the next run. The job unschedules it when digests are off globally and no member has turned them on. Saving a new digest day or time also unschedules it. Its only job is to fire `fluent_community_send_daily_digest`, where the batching happens, so hook that action for the actual send. It takes no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:72` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community_send_daily_digest_init', function () {
    // Your code here...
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

Core schedules it two minutes after a space post is published. It schedules it only when the space has mail subscribers or the post mentions a member who wants mention emails. The handler mails recipients 60 at a time and stores its position in the post's `_last_email_user_id` custom meta. When it runs out of time, it schedules this action again, so the action can fire many times for one post. The handler stops when the post is no longer viewable, for example after a moderator removed it. The argument is the post ID. The handler also accepts a `Feed` model.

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

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/email_notify_new_posts', function ($feedId) {
    // Your code here, with $feedId...
}, 10, 1);
```

**Related:** [`fluent_community/space_feed/created`](/hooks/actions/feeds#fluent-community-space-feed-created) · [`fluent_community/email_notify_users_everyone_tag`](#fluent-community-email-notify-users-everyone-tag)

<a id="fluent-community-email-notify-users-everyone-tag"></a>

## `fluent_community/email_notify_users_everyone_tag`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Action Scheduler task that emails an announcement post to the members of its space.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Core queues it five minutes after a space admin or moderator publishes a post with the everyone tag. It ignores the per-space post subscriptions. It honours the announcement email preference: a member who turned announcement emails off is skipped, unless they turned them back on for this space. The handler mails 100 members per batch and passes its position in the second argument. It queues itself again when it runs out of time, so it fires many times for one post. It stops at once when the post is gone or no longer viewable, or when the matching `space_feed/created` notification row is missing. `fluent_community/announcement_email/hold` can stop any batch.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feedId` | `int` | ID of the post to announce. |
| 2 | `$lastSendUserId` | `int` | Highest recipient ID already mailed; 0 on the first batch. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:495` | No parameters |
| Core | `fluent-community/app/Hooks/Handlers/NotificationEventHandler.php:755` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/email_notify_users_everyone_tag', function ($feedId, $lastSendUserId) {
    // Your code here, with $feedId and $lastSendUserId...
}, 10, 2);
```

**Related:** [`fluent_community/feed/scheduling_everyone_tag`](/hooks/actions/feeds#fluent-community-feed-scheduling-everyone-tag) · [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts)

<a id="fluent-community-space-feed-email-notify-sub-query"></a>

## `fluent_community/space_feed/email_notify_sub_query`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Passes the recipient sub-query for space post emails by reference, so you can add recipients.

Core fires it with `do_action_ref_array()` from two places. The first is the cheap `exists()` check that decides whether to queue the mail job at all. The second is the batch job that selects the recipients. The same hook fires at both, so one callback covers both. At this point the query is an inner group over `User` that works with `orWhere`. In the batch job, the outer query also requires an active space membership and an active profile. Recipients you add cannot get around those rules there. The `exists()` check has no such outer rules.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `\FluentCommunity\Framework\Database\Orm\Builder` | The recipient sub-query, passed by reference. |
| 2 | `$feed` | `\FluentCommunity\App\Models\Feed` | The post the email is about. |
| 3 | `$space` | `\FluentCommunity\App\Models\Space` | The space the post belongs to. |
| 4 | `$types` | `array` | Notification event keys being matched: `np_by_member`, plus `np_by_admin` when the author is a space admin or moderator. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:86` | `&$query` (mixed)<br>`$feed` (Feed)<br>`$space` (Space)<br>`$events` (mixed) |
| Core | `fluent-community/app/Hooks/Handlers/EmailNotificationHandler.php:148` | `&$query` (mixed)<br>`$feed` (Feed)<br>`$space` (Space)<br>`$events` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/space_feed/email_notify_sub_query', function ($query, $feed, $space, $types) {
    // Your code here, with $query, $feed and $space and the rest...
}, 10, 4);
```

**Related:** [`fluent_community/email_notify_new_posts`](#fluent-community-email-notify-new-posts)

