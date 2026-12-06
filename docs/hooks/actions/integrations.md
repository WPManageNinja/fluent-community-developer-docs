---
title: "Integrations Actions"
description: "Integrations action hooks for FluentCommunity."
---

# Integrations Actions

9 unique action hooks currently map to this category, across 10 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/fluent_event/init`](#fluent-community-fluent-event-init) | Core | 1 | `fluent-community/Modules/Integrations/Integrations.php:67` |
| [`fluent_community/install_fluent_event_plugin`](#fluent-community-install-fluent-event-plugin) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:470` |
| [`fluent_community/install_fluent_notify_plugin`](#fluent-community-install-fluent-notify-plugin) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:470` |
| [`fluent_community/install_fluent_player_plugin`](#fluent-community-install-fluent-player-plugin) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:470` |
| [`fluent_community/install_messaging_plugin`](#fluent-community-install-messaging-plugin) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:470` |
| [`fluent_community/paywall_added`](#fluent-community-paywall-added) | Core | 1 | `fluent-community/Modules/Integrations/FluentCart/Http/Controllers/PaywallController.php:152` |
| [`fluent_community/paywall_removed`](#fluent-community-paywall-removed) | Core | 1 | `fluent-community/Modules/Integrations/FluentCart/Http/Controllers/PaywallController.php:181` |
| [`fluent_community/product_integration_feed_created`](#fluent-community-product-integration-feed-created) | Core | 1 | `fluent-community/Modules/Integrations/FluentCart/Paywalls.php:84` |
| [`fluent_community/product_integration_feed_updated`](#fluent-community-product-integration-feed-updated) | Core | 2 | `fluent-community/Modules/Integrations/FluentCart/Paywalls.php:57` |

<a id="fluent-community-fluent-event-init"></a>

## `fluent_community/fluent_event/init`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when the FluentEvent integration is on, so that the events add-on can register itself.

It runs while the plugins load (during `plugins_loaded`), before `init`. So a listener added on `init` never sees it. For that reason, the FluentEvent add-on may also call its own handler directly afterwards. A listener can then run with no arguments at all, so give the callback default values. The hook does not fire when the integration is off, and a listener must not treat it as one-time setup. The settings it carries are raw stored values. Sanitise the route slug before you use it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$app` | `\FluentCommunity\Framework\Foundation\Application` | The application instance. |
| 2 | `$settings` | `array` | The integration settings, including the events route slug. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/Integrations.php:67` | `$app` (mixed)<br>`$fluentEventSettings` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/fluent_event/init', function ($app, $settings) {
    // Your code here, with $app and $settings...
}, 10, 2);
```

**Related:** [`fluent_community/install_fluent_event_plugin`](#fluent-community-install-fluent-event-plugin)

<a id="fluent-community-install-fluent-event-plugin"></a>

## `fluent_community/install_fluent_event_plugin`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an administrator asks to install the FluentEvent plugin from the add-ons screen.

FluentEvent is not hosted on wordpress.org, so core has no installer for it. Pro listens and downloads the plugin from the vendor, then installs it inside the same request. The name of Pro's installer helper suggests a background job, but it runs in the request. The endpoint checks for Pro before it fires the action. It also checks that something listens. A site with no listener gets an error that tells it to install the plugin manually. A listener reports a failure by throwing an exception, and the endpoint returns the message to the client.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:470` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/install_fluent_event_plugin', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/fluent_event/init`](#fluent-community-fluent-event-init) · [`fluent_community/can_install_addons`](/hooks/filters/integrations#fluent-community-can-install-addons) · [`fluent_community/install_messaging_plugin`](#fluent-community-install-messaging-plugin)

<a id="fluent-community-install-fluent-notify-plugin"></a>

## `fluent_community/install_fluent_notify_plugin`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an administrator asks to install the FluentNotify plugin from inside the community.

FluentNotify is not hosted on wordpress.org, so core has no installer for it. Pro listens and installs the plugin directly, inside the request. Unlike the messaging, player and event hooks, no Pro check runs before it. The endpoint checks `has_action()` first and returns an error when nothing listens. So a free site gets an "install it manually" message instead of a false success. The push notification settings read the same `has_action()` result to decide whether to show an install button. The action has no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:470` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/install_fluent_notify_plugin', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/install_messaging_plugin`](#fluent-community-install-messaging-plugin) · [`fluent_community/install_fluent_player_plugin`](#fluent-community-install-fluent-player-plugin)

<a id="fluent-community-install-fluent-player-plugin"></a>

## `fluent_community/install_fluent_player_plugin`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an administrator asks to install the FluentPlayer plugin from the add-ons screen.

The endpoint checks for Pro before it fires the action. A site without Pro gets an error that tells it to upgrade. Pro listens and installs the plugin inside the request, from its wordpress.org download. If nothing listens, the endpoint returns an error instead of reporting success. The action has no arguments.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:470` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/install_fluent_player_plugin', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/install_messaging_plugin`](#fluent-community-install-messaging-plugin) · [`fluent_community/install_fluent_notify_plugin`](#fluent-community-install-fluent-notify-plugin) · [`fluent_community/fluentplayer_defaults_settings`](/hooks/filters/integrations#fluent-community-fluentplayer-defaults-settings)

<a id="fluent-community-install-messaging-plugin"></a>

## `fluent_community/install_messaging_plugin`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when an administrator asks to install the Fluent Messages plugin from the add-ons screen.

Fluent Messages is not hosted on wordpress.org, so core has no installer for it. Pro listens and installs the plugin directly from the vendor's download server. The endpoint checks for Pro before it fires the action. It also returns an error when nothing listens, so it never reports success without an install. The action carries no arguments and returns no result. It runs synchronously inside the request. If a listener throws an exception, the endpoint returns its message as the error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:470` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/install_messaging_plugin', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/install_fluent_player_plugin`](#fluent-community-install-fluent-player-plugin) · [`fluent_community/install_fluent_notify_plugin`](#fluent-community-install-fluent-notify-plugin)

<a id="fluent-community-paywall-added"></a>

## `fluent_community/paywall_added`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a FluentCart product is attached to a space or course as a paywall.

When it runs, the product ID is already saved in the space's `settings.cart_product_ids`. Core listens and finds or creates the product's FluentCommunity integration feed, so that a paid order grants access. That listener is what makes the paywall work. The hook needs FluentCart. Without FluentCart, the whole route group does not exist.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space or course that gets the paywall. |
| 2 | `$productId` | `int` | The FluentCart product ID. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentCart/Http/Controllers/PaywallController.php:152` | `$space` (Space)<br>`$productId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/paywall_added', function ($space, $productId) {
    // Your code here, with $space and $productId...
}, 10, 2);
```

**Related:** [`fluent_community/paywall_removed`](#fluent-community-paywall-removed) · [`fluent_community/product_integration_feed_created`](#fluent-community-product-integration-feed-created)

<a id="fluent-community-paywall-removed"></a>

## `fluent_community/paywall_removed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a FluentCart product is detached from a space or course.

The third argument is the raw request payload, and core reads one key from it. Unless `revoke_access` is exactly `yes`, the core listener returns at once. The product's integration feed then keeps granting access to the space, even though the paywall is gone. So removing the paywall and revoking access are separate decisions.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space or course that lost the paywall. |
| 2 | `$productId` | `int` | The FluentCart product ID. |
| 3 | `$requestData` | `array` | The full request payload. `revoke_access` decides whether core updates the integration feed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentCart/Http/Controllers/PaywallController.php:181` | `$space` (Space)<br>`$productId` (int)<br>`$request->all()` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/paywall_removed', function ($space, $productId, $requestData) {
    // Your code here, with $space, $productId and $requestData...
}, 10, 3);
```

**Related:** [`fluent_community/paywall_added`](#fluent-community-paywall-added) · [`fluent_community/product_integration_feed_updated`](#fluent-community-product-integration-feed-updated)

<a id="fluent-community-product-integration-feed-created"></a>

## `fluent_community/product_integration_feed_created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when core creates a new FluentCommunity integration feed on a FluentCart product.

Core creates a feed only when the product has no enabled FluentCommunity integration that listens for `order_paid_done`. If one exists, core adds the space to it and fires `fluent_community/product_integration_feed_updated` instead. The first argument can be `null` when the record could not be created. The arguments are IDs, not models. The second argument is the product ID here, while the update hook passes the space ID.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$integrationId` | `int` | ID of the created `ProductMeta` integration row, or `null` if creation failed. |
| 2 | `$productId` | `int` | The FluentCart product that the integration belongs to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentCart/Paywalls.php:84` | `$communityIntegration->id ?? null` (int)<br>`$productId` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/product_integration_feed_created', function ($integrationId, $productId) {
    // Your code here, with $integrationId and $productId...
}, 10, 2);
```

**Related:** [`fluent_community/product_integration_feed_updated`](#fluent-community-product-integration-feed-updated) · [`fluent_community/paywall_added`](#fluent-community-paywall-added)

<a id="fluent-community-product-integration-feed-updated"></a>

## `fluent_community/product_integration_feed_updated`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Fires when a space or course is added to or removed from a product's integration feed.

Adding and removing both use this one hook, and the arguments do not say which happened. Check the integration's `space_ids` or `course_ids` if you need to know. Core keeps courses under `course_ids` and community spaces under `space_ids`, based on the space type. The second argument is the space ID. The create hook passes the product ID there instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$integrationId` | `int` | ID of the updated `ProductMeta` integration row. |
| 2 | `$spaceId` | `int` | The space or course that was added or removed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Integrations/FluentCart/Paywalls.php:57` | `$integration->id` (int)<br>`$space->id` (int) |
| Core | `fluent-community/Modules/Integrations/FluentCart/Paywalls.php:120` | `$integration->id` (int)<br>`$space->id` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/product_integration_feed_updated', function ($integrationId, $spaceId) {
    // Your code here, with $integrationId and $spaceId...
}, 10, 2);
```

**Related:** [`fluent_community/product_integration_feed_created`](#fluent-community-product-integration-feed-created) · [`fluent_community/paywall_removed`](#fluent-community-paywall-removed)

