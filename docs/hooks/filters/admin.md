---
title: "Admin Filters"
description: "Admin filter hooks for FluentCommunity."
---

# Admin Filters

2 unique filter hooks currently map to this category, across 2 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/show_wp_admin_link`](#fluent-community-show-wp-admin-link) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:177` |
| [`fluent_community/webhooks/can_manage`](#fluent-community-webhooks-can-manage) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Webhooks/WebhookModule.php:29` |

<a id="fluent-community-show-wp-admin-link"></a>

## `fluent_community/show_wp_admin_link`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Hides the WordPress admin link in the portal sidebar.

The default is true, and the value is tested for truthiness. The plugin reads it late, while the sidebar renders. It reads it only for a site admin on a site that runs Pro. On the free plugin, the upgrade link takes that place and the filter never runs. Returning false hides the link only. It does not restrict access to the admin area. The link that WordPress itself adds in the other direction is separate.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$show` | `bool` | Whether to show the link. True by default. |

**Return:** `bool`: tested for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:177` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/show_wp_admin_link', function ($show) {
    // Change $show here...
    return $show;
}, 10, 1);
```

<a id="fluent-community-webhooks-can-manage"></a>

## `fluent_community/webhooks/can_manage`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Decides who may manage the incoming webhooks.

The default is the WordPress `create_users` capability, which means an administrator on a single site. The filter decides whether the incoming webhooks item shows in the settings menu. The webhook endpoints also check it, but they require a site admin (`Helper::isSiteAdmin()`) as well. So returning `true` does not open the endpoints to anyone else.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$canManage` | `bool` | Whether the current user has `create_users`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Webhooks/WebhookModule.php:29` | `current_user_can('create_users')` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/webhooks/can_manage', function ($canManage) {
    // Change $canManage here...
    return $canManage;
}, 10, 1);
```

