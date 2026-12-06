---
title: "Notifications Actions"
description: "Notifications action hooks for FluentCommunity."
---

# Notifications Actions

1 unique action hook currently map to this category, across 1 call site.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/remove_old_notifications`](#fluent-community-remove-old-notifications) | Core | 1 | `fluent-community/app/Hooks/Handlers/Scheduler.php:37` |

<a id="fluent-community-remove-old-notifications"></a>

## `fluent_community/remove_old_notifications`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires once a day to delete notifications older than a month.

The `fluent_community_daily_jobs` handler fires it. The core callback deletes notifications whose `updated_at` is more than a month old, with their subscriber rows. It works in batches of 100 and keeps going until none are left or the request has used about 30 seconds. A large backlog can therefore take more than one day. When no old notifications are left, it also deletes feed meta rows `_last_email_user_id` and `_last_mention_email_user_id` older than a week. It takes no arguments. It runs in an Action Scheduler request, so there is no current user.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:37` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/remove_old_notifications', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community_daily_jobs`](/hooks/actions/settings#fluent-community-daily-jobs)

