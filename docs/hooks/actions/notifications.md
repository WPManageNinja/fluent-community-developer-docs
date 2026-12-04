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
- **When it fires:** Fires once a day to prune notifications older than a month.

Dispatched from the `fluent_community_daily_jobs` handler. The core callback deletes at most 100 rows whose `updated_at` is over a month old per run, so a backlog is cleared gradually rather than in one pass. It takes no arguments and runs in an Action Scheduler request, so there is no current user.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/Scheduler.php:37` | No parameters |

### Example

```php
add_action('fluent_community/remove_old_notifications', function () {
}, 10, 0);
```

**Related:** [`fluent_community_daily_jobs`](/hooks/actions/settings#fluent-community-daily-jobs)

