---
title: "Settings Actions"
description: "Settings action hooks for FluentCommunity."
---

# Settings Actions

3 unique action hooks currently map to this category, across 7 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community_daily_jobs`](#fluent-community-daily-jobs) | Core | 3 | `fluent-community/app/Hooks/Handlers/ActivationHandler.php:30` |
| [`fluent_community_scheduled_hour_jobs`](#fluent-community-scheduled-hour-jobs) | Core | 3 | `fluent-community/app/Hooks/Handlers/ActivationHandler.php:26` |
| [`fluent_community/recache_color_schema`](#fluent-community-recache-color-schema) | Core | 1 | `fluent-community/app/Functions/Utility.php:1763` |

<a id="fluent-community-daily-jobs"></a>

## `fluent_community_daily_jobs`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Action Scheduler task that runs once every 24 hours for the plugin's daily maintenance.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Core schedules it on activation, in the `fluent-community` Action Scheduler group. When a site administrator loads the portal, core schedules it again if it is missing. Core uses it to fire `fluent_community/remove_old_notifications` and to delete Action Scheduler logs older than seven days. At priority 20, the Insights tracker purges expired activity and resumes an unfinished backfill. Pro's leaderboard uses it to sync points again. It takes no arguments and runs in a queue-runner request, so no current user is available.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/ActivationHandler.php:30` | No parameters |
| Core | `fluent-community/boot/app.php:21` | No parameters |
| Core | `fluent-community/boot/app.php:124` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community_daily_jobs', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community_scheduled_hour_jobs`](#fluent-community-scheduled-hour-jobs)

<a id="fluent-community-scheduled-hour-jobs"></a>

## `fluent_community_scheduled_hour_jobs`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Action Scheduler task that runs hourly for the plugin's short-interval maintenance.

::: info Scheduled job
This action is not fired inline. It is registered as a recurring background job
and runs on a schedule, so the source below is where the job is *scheduled*, not
where it fires. Hook it with `add_action()` as usual.
:::

Core uses it to check the daily digest schedule again and to fire `fluent_community/maybe_delete_draft_medias`. The cleanup handler also uses it to resume stalled space deletions and member content purges. Like the daily job, core unschedules it on deactivation, and it takes no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/ActivationHandler.php:26` | No parameters |
| Core | `fluent-community/boot/app.php:17` | No parameters |
| Core | `fluent-community/boot/app.php:120` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community_scheduled_hour_jobs', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community_daily_jobs`](#fluent-community-daily-jobs) · [`fluent_community_send_daily_digest`](/hooks/actions/emails#fluent-community-send-daily-digest)

<a id="fluent-community-recache-color-schema"></a>

## `fluent_community/recache_color_schema`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Signals that the cached portal colour CSS is stale and needs a rebuild.

`Utility::getColorCssVariables()` fires it when a `cached_css` value exists but a different plugin version generated it. That usually means an upgrade. It asks for a rebuild. Core itself does nothing with it. Pro answers by clearing the cached option, generating the light and dark CSS again and saving it. The stale CSS is still returned for the current request. The rebuild takes effect on the next one.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1763` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/recache_color_schema', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/color_schmea_config`](/hooks/filters/settings#fluent-community-color-schmea-config)

