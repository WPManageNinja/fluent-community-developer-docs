---
title: "Notifications Filters"
description: "Notifications filter hooks for FluentCommunity."
---

# Notifications Filters

7 unique filter hooks currently map to this category, across 7 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/aggregated_notification_prefs`](#fluent-community-aggregated-notification-prefs) | Core | 1 | `fluent-community/app/Services/NotificationPref.php:507` |
| [`fluent_community/enable_notification_toast`](#fluent-community-enable-notification-toast) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1364` |
| [`fluent_community/notification_toast_items`](#fluent-community-notification-toast-items) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1441` |
| [`fluent_community/notification_toast_limit`](#fluent-community-notification-toast-limit) | Core | 1 | `fluent-community/app/Http/Controllers/FeedsController.php:1368` |
| [`fluent_community/notifications_api_response`](#fluent-community-notifications-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/NotificationsController.php:38` |
| [`fluent_community/profile_notification_pref_api_response`](#fluent-community-profile-notification-pref-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:1012` |
| [`fluent_community/unread_notifications_api_response`](#fluent-community-unread-notifications-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/NotificationsController.php:61` |

<a id="fluent-community-aggregated-notification-prefs"></a>

## `fluent_community/aggregated_notification_prefs`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/NotificationPref.php:507` | `[ [ 'mail', 'digest' ], ]` (array) |

### Example

```php
add_filter('fluent_community/aggregated_notification_prefs', function ($param1) {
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
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1364` | `true` (bool)<br>`$userId` (int) |

### Example

```php
add_filter('fluent_community/enable_notification_toast', function ($param1, $userId) {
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
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1441` | `$items` (mixed)<br>`$userId` (int) |

### Example

```php
add_filter('fluent_community/notification_toast_items', function ($items, $userId) {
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
| Core | `fluent-community/app/Http/Controllers/FeedsController.php:1368` | `3` (int)<br>`$userId` (int) |

### Example

```php
add_filter('fluent_community/notification_toast_limit', function ($param1, $userId) {
    return $param1;
}, 10, 2);
```

<a id="fluent-community-notifications-api-response"></a>

## `fluent_community/notifications_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the paginated notification listing response.

Serves the full notification centre, ordered by `updated_at` descending — notifications are coalesced and bumped rather than duplicated, so the order reflects last activity, not creation. `unread_count` is a separate query over all unread notifications and is unaffected by the status or type filter applied to the list itself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `notifications` paginator and `unread_count`. |
| 2 | `$requestData` | `array` | The full request parameters, including `status` and `notification_type`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/NotificationsController.php:38` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

```php
add_filter('fluent_community/notifications_api_response', function ($data, $requestData) {
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/unread_notifications_api_response`](#fluent-community-unread-notifications-api-response)

<a id="fluent-community-profile-notification-pref-api-response"></a>

## `fluent_community/profile_notification_pref_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the notification preferences payload for a member.

Backs the notification settings screen. The payload holds `user_globals` cast to an object, the member's space groups, per-space preferences, the digest day already translated to a full weekday name, and the default messaging email frequency, which is forced to `no` when messaging email is switched off globally. The screen is also reachable through a signed URL from an email, so callbacks may run for a visitor who is not otherwise logged in.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `user_globals`, `spaceGroups`, `space_prefs`, `digestEmailDay`, `default_messaging_email_frequency`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:1012` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

```php
add_filter('fluent_community/profile_notification_pref_api_response', function ($data, $requestData) {
    return $data;
}, 10, 2);
```

<a id="fluent-community-unread-notifications-api-response"></a>

## `fluent_community/unread_notifications_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the unread-notification response used by the header dropdown.

Distinct from the paginated listing: it returns at most 50 unread notifications with no paging, and its `unread_count` is a separate query that can therefore exceed the number of items returned. The type filter from the request applies to the list but not to the count.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `notifications` list and `unread_count`. |
| 2 | `$requestData` | `array` | The full request parameters, including `notification_type`. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/NotificationsController.php:61` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

```php
add_filter('fluent_community/unread_notifications_api_response', function ($data, $requestData) {
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/notifications_api_response`](#fluent-community-notifications-api-response)

