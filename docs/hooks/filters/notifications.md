---
title: "Notifications Filters"
description: "Notifications filter hooks for FluentCommunity."
---

# Notifications Filters

7 unique filter hooks currently map to this category, across 7 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/aggregated_notification_prefs`](#fluent-community-aggregated-notification-prefs) | Core | 1 | `fluent-community/app/Services/NotificationPref.php:516` |
| [`fluent_community/enable_notification_toast`](#fluent-community-enable-notification-toast) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1371` |
| [`fluent_community/notification_toast_items`](#fluent-community-notification-toast-items) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1464` |
| [`fluent_community/notification_toast_limit`](#fluent-community-notification-toast-limit) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1375` |
| [`fluent_community/notifications_api_response`](#fluent-community-notifications-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/NotificationsController.php:38` |
| [`fluent_community/profile_notification_pref_api_response`](#fluent-community-profile-notification-pref-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:1038` |
| [`fluent_community/unread_notifications_api_response`](#fluent-community-unread-notifications-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/NotificationsController.php:61` |

<a id="fluent-community-aggregated-notification-prefs"></a>

## `fluent_community/aggregated_notification_prefs`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/NotificationPref.php:516` | `[ [ 'mail', 'digest' ], ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/aggregated_notification_prefs', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-enable-notification-toast"></a>

## `fluent_community/enable_notification_toast`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1371` | `true` (bool)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/enable_notification_toast', function ($param1, $userId) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 2);
```

<a id="fluent-community-notification-toast-items"></a>

## `fluent_community/notification_toast_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1464` | `$items` (mixed)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/notification_toast_items', function ($items, $userId) {
    // Change $items here, using the other arguments if needed...
    return $items;
}, 10, 2);
```

<a id="fluent-community-notification-toast-limit"></a>

## `fluent_community/notification_toast_limit`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1375` | `3` (int)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/notification_toast_limit', function ($param1, $userId) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 2);
```

<a id="fluent-community-notifications-api-response"></a>

## `fluent_community/notifications_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the paged notification list response.

This endpoint serves the full notification centre, ordered by `updated_at` with the newest first. Notifications are combined and bumped, not duplicated, so the order shows the last activity, not the creation time. `unread_count` comes from a separate query over all unread notifications. The status or type filter on the list does not change it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: the `notifications` paginator and `unread_count`. |
| 2 | `$requestData` | `array` | The full request parameters, including `status` and `notification_type`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/NotificationsController.php:38` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/notifications_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/unread_notifications_api_response`](#fluent-community-unread-notifications-api-response)

<a id="fluent-community-profile-notification-pref-api-response"></a>

## `fluent_community/profile_notification_pref_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the notification preferences data for a member.

It backs the notification settings screen. The payload holds `user_globals` cast to an object, the member's space groups and the per-space preferences. It also holds the digest day as a full weekday name and the default messaging email frequency. That frequency is `no` when messaging email is off globally. The `announcement_*` keys carry the member's announcement email choices. Members also reach this screen from a signed link in an email, and that link can log them in automatically.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `user_globals`, `spaceGroups`, `space_prefs`, `digestEmailDay`, `default_messaging_email_frequency`, `crm_email_status`, `push_available`, `announcement_enabled`, `announcement_allowed` and `announcement_space_ids`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:1038` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/profile_notification_pref_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-unread-notifications-api-response"></a>

## `fluent_community/unread_notifications_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the unread notification response that the header dropdown uses.

This is a separate endpoint from the paged list. It returns at most 50 unread notifications, without paging. Its `unread_count` comes from a separate query, so it can be higher than the number of items returned. The type filter from the request applies to the list, not to the count.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: the `notifications` list and `unread_count`. |
| 2 | `$requestData` | `array` | The full request parameters, including `notification_type`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/NotificationsController.php:61` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/unread_notifications_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/notifications_api_response`](#fluent-community-notifications-api-response)

