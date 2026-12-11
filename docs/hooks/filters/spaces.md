---
title: "Spaces Filters"
description: "Spaces filter hooks for FluentCommunity."
---

# Spaces Filters

25 unique filter hooks currently map to this category, across 28 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/all_spaces_api_response`](#fluent-community-all-spaces-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:255` |
| [`fluent_community/default_main_menu_items`](#fluent-community-default-main-menu-items) | Core | 1 | `fluent-community/app/Services/Helper.php:1886` |
| [`fluent_community/get_lockscreen_settings`](#fluent-community-get-lockscreen-settings) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:1124` |
| [`fluent_community/lockscreen_fields`](#fluent-community-lockscreen-fields) | Core | 1 | `fluent-community/app/Services/LockscreenService.php:80` |
| [`fluent_community/lockscreen_formatted_field`](#fluent-community-lockscreen-formatted-field) | Core | 1 | `fluent-community/app/Services/LockscreenService.php:130` |
| [`fluent_community/main_menu_items`](#fluent-community-main-menu-items) | Core | 2 | `fluent-community/app/Functions/Utility.php:1902` |
| [`fluent_community/menu_groups`](#fluent-community-menu-groups) | Core | 1 | `fluent-community/app/Services/Helper.php:2047` |
| [`fluent_community/menu_items_api_response`](#fluent-community-menu-items-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/OptionController.php:31` |
| [`fluent_community/menu_settings_api_response`](#fluent-community-menu-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:129` |
| [`fluent_community/mobile_menu`](#fluent-community-mobile-menu) | Core | 1 | `fluent-community/app/Services/Helper.php:2361` |
| [`fluent_community/settings_menu`](#fluent-community-settings-menu) | Core | 1 | `fluent-community/app/Functions/Utility.php:1897` |
| [`fluent_community/space_api_response`](#fluent-community-space-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:283` |
| [`fluent_community/space_groups_api_response`](#fluent-community-space-groups-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:957` |
| [`fluent_community/space_page/access_message_html`](#fluent-community-space-page-access-message-html) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:289` |
| [`fluent_community/space_page/formatted_page`](#fluent-community-space-page-formatted-page) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:195` |
| [`fluent_community/space_page/layout_templates`](#fluent-community-space-page-layout-templates) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:351` |
| [`fluent_community/space_page/nav_query_limit`](#fluent-community-space-page-nav-query-limit) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:514` |
| [`fluent_community/space_page/update_data`](#fluent-community-space-page-update-data) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:227` |
| [`fluent_community/space_permalink`](#fluent-community-space-permalink) | Core | 1 | `fluent-community/app/Models/BaseSpace.php:553` |
| [`fluent_community/space/create_data`](#fluent-community-space-create-data) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:87` |
| [`fluent_community/space/join_status_for_private`](#fluent-community-space-join-status-for-private) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:537` |
| [`fluent_community/space/meta_fields`](#fluent-community-space-meta-fields) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:1134` |
| [`fluent_community/space/update_data`](#fluent-community-space-update-data) | Core | 1 | `fluent-community/app/Http/Controllers/SpaceController.php:361` |
| [`fluent_community/spaces_api_response`](#fluent-community-spaces-api-response) | Core | 2 | `fluent-community/app/Http/Controllers/SpaceController.php:41` |
| [`fluent_community/update_lockscreen_settings`](#fluent-community-update-lockscreen-settings) | <span class="pro-badge">PRO</span> | 2 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:506` |

<a id="fluent-community-all-spaces-api-response"></a>

## `fluent_community/all_spaces_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the paged response of the all-spaces endpoint.

This endpoint differs from the ones behind `fluent_community/spaces_api_response`. It lists the spaces a viewer can see, joined or not. A viewer who is not a community moderator sees public and private spaces, plus any secret space they are an active member of. Core sets the member count to zero for spaces that hide it from people who cannot view members. Each space has already been through `formatSpaceData()` and `fluent_community/space`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a paged `spaces` block. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:255` | `[ 'spaces' => $spaces, ]` (array)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/all_spaces_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/spaces_api_response`](#fluent-community-spaces-api-response) · [`fluent_community/space`](/hooks/actions/spaces#fluent-community-space)

<a id="fluent-community-default-main-menu-items"></a>

## `fluent_community/default_main_menu_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the default main menu items, so an add-on can add its own.

Items are keyed by slug. Each one has its title, whether it is a system item, whether it is locked, and whether it starts enabled. The core items are in the array too. Core merges the result with the menu that the admin saved. A saved item takes its `is_system`, `is_locked` and `is_unavailable` flags from here. A saved system item also takes its link and, when it has no icon, its icon. An add-on item that the saved menu does not have is appended. A saved system item whose slug is no longer supplied is dropped. That last rule removes an add-on's item when the add-on is deactivated, so the filter must answer on every request, not once at install time. A core slug that the saved menu lacks is not appended. Core caches the menu for the rest of the request the first time it builds the menu for display, so add the filter early. An add-on usually also has to register its route, or the item links nowhere.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$items` | `array` | Slug => item definition. |

**Return:** `array`. The menu items available to the portal.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1886` | `$defaultMainMenuItems` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_main_menu_items', function ($items) {
    // Change $items here...
    return $items;
}, 10, 1);
```

**Related:** [`fluent_community/app_route_paths`](/hooks/filters/rendering#fluent-community-app-route-paths) · [`fluent_community/main_menu_items`](#fluent-community-main-menu-items)

<a id="fluent-community-get-lockscreen-settings"></a>

## `fluent_community/get_lockscreen_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the lock screen settings served for one space.

This is the settings view, reached through the space lock screen endpoint. The lock screen that readers see is built by `LockscreenService::getLockscreenConfig()`, and only for spaces whose privacy is `private`. For a secret space the viewer is not a member or admin of, the endpoint returns a 404 before the filter runs.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$lockscreen` | `array` | The stored lock screen field definitions. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose lock screen was requested. |

**Return:** The lock screen settings array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:1124` | `$lockscreen` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/get_lockscreen_settings', function ($lockscreen, $space) {
    // Change $lockscreen here, using the other arguments if needed...
    return $lockscreen;
}, 10, 2);
```

**Related:** [`fluent_community/lockscreen_fields`](#fluent-community-lockscreen-fields)

<a id="fluent-community-lockscreen-fields"></a>

## `fluent_community/lockscreen_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the field definitions that make up a space's lock screen.

Each entry has a `name`, a `type` such as `block` or `image`, and the display keys for that type. Core's own callback runs at priority 10 and removes fields whose plugin is not active, matched on `name`. It removes `paywall` without FluentCart, and `welcome_banner` and `course_reviews` without Pro. Add your fields at a later priority if they must survive. In view-only mode, core has already rendered `block` content with `do_blocks()` (shortcodes stripped, not through `the_content`) and run the smart code parser on it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | The lock screen field definitions. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space that the lock screen belongs to. |

**Return:** `array`. A list of field definitions. Return a re-indexed list; the core callback uses `array_values()`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/LockscreenService.php:80` | `$settings` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lockscreen_fields', function ($fields, $space) {
    // Change $fields here, using the other arguments if needed...
    return $fields;
}, 10, 2);
```

**Related:** [`fluent_community/lockscreen_formatted_field`](#fluent-community-lockscreen-formatted-field) · [`fluent_community/get_lockscreen_settings`](#fluent-community-get-lockscreen-settings)

<a id="fluent-community-lockscreen-formatted-field"></a>

## `fluent_community/lockscreen_formatted_field`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters one lock screen field after core has cleaned it for storage.

It runs once per submitted field on save. The core sanitiser keeps a fixed set of keys only: `type`, `name`, `label`, `new_tab`, the heading, description and button text, and the colour fields. It also keeps `button_link` as a URL, `hidden`, `content` for block fields and `background_image`. Any custom key you added on the read side is gone before this filter, so add it back here. The second argument is the raw submitted field, where you will find it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$formattedField` | `array` | The cleaned field, ready to store. |
| 2 | `$value` | `array` | The raw submitted field, including keys the sanitiser dropped. |
| 3 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space being saved. |

**Return:** The field array to store.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/LockscreenService.php:130` | `$formattedField` (mixed)<br>`$value` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lockscreen_formatted_field', function ($formattedField, $value, $space) {
    // Change $formattedField here, using the other arguments if needed...
    return $formattedField;
}, 10, 3);
```

**Related:** [`fluent_community/lockscreen_fields`](#fluent-community-lockscreen-fields)

<a id="fluent-community-main-menu-items"></a>

## `fluent_community/main_menu_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the main navigation items above the space list in the portal sidebar.

Two call sites apply it, and both start from the stored `mainMenuItems` group: the sidebar data builder and the server-side header renderer. Items are keyed by slug, such as `all_feeds` and `spaces`. The core Course module uses this filter to remove its own entry when the course feature is off. The mobile bottom bar reads `all_feeds` and `spaces` from the menu group without this filter. Removing an item here therefore does not remove it on mobile; use `fluent_community/mobile_menu` for that.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$items` | `array` | Menu items keyed by slug, each with `title`, `shape_svg` and route data. |
| 2 | `$scope` | `string` | Where the menu is built; `sidebar` from the sidebar builder. |

**Return:** `array`. The item map, keyed by slug.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1902` | `$primaryMenuItems` (mixed)<br>`$scope` (mixed) |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1341` | `$items` (mixed)<br>`$scope` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/main_menu_items', function ($items, $scope) {
    // Change $items here, using the other arguments if needed...
    return $items;
}, 10, 2);
```

**Related:** [`fluent_community/mobile_menu`](#fluent-community-mobile-menu) · [`fluent_community/menu_groups`](#fluent-community-menu-groups) · [`fluent_community/sidebar_menu_groups_config`](/hooks/filters/rendering#fluent-community-sidebar-menu-groups-config)

<a id="fluent-community-menu-groups"></a>

## `fluent_community/menu_groups`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the menu group structure that the sidebar is built from.

Core applies it only when it builds the menu in the `view` context. The admin menu settings screen uses the edit context, so it never sees this filter. By this point core has already removed the links that the current user may not see. The array holds four keys: `mainMenuItems`, `profileDropdownItems`, `beforeCommunityMenuItems` and `afterCommunityLinkGroups`. Core caches the result for the rest of the request.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$menuGroups` | `array` | The four menu groups: `mainMenuItems`, `profileDropdownItems`, `beforeCommunityMenuItems`, `afterCommunityLinkGroups`. |

**Return:** `array`. The group map. Keep all four keys; the sidebar builder reads them all.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2047` | `$menuGroups` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/menu_groups', function ($menuGroups) {
    // Change $menuGroups here...
    return $menuGroups;
}, 10, 1);
```

**Related:** [`fluent_community/main_menu_items`](#fluent-community-main-menu-items) · [`fluent_community/menu_settings_api_response`](#fluent-community-menu-settings-api-response)

<a id="fluent-community-menu-items-api-response"></a>

## `fluent_community/menu_items_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the sidebar navigation data that the portal fetches to refresh its menu.

The payload is the plain output of `Utility::getPortalSidebarData('sidebar')`: `primaryItems`, `spaceGroups`, `settingsItems`, `topInlineLinks`, `bottomLinkGroups`, `is_admin`, `has_color_scheme` and `context`. There is no `menu` key around it. `fluent_community/sidebar_menu_groups_config` filters the same structure one step earlier, and the server-rendered sidebar uses that one too. Changes made here affect the REST refresh only.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The sidebar data structure. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The sidebar data array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/OptionController.php:31` | `$data` (mixed)<br>`$this->request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/menu_items_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/sidebar_menu_groups_config`](/hooks/filters/rendering#fluent-community-sidebar-menu-groups-config) · [`fluent_community/main_menu_items`](#fluent-community-main-menu-items)

<a id="fluent-community-menu-settings-api-response"></a>

## `fluent_community/menu_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the menu configuration that the admin menu settings screen loads.

It is the editing counterpart of `fluent_community/menu_items_api_response`. It returns the stored configuration, including disabled and access-restricted entries, because the screen must be able to turn them back on. Groups under `afterCommunityLinkGroups` are normalised to `title`, `slug` and a re-indexed `items` list. Groups without a title are dropped.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `menuSettings` structure. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:129` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/menu_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/menu_groups`](#fluent-community-menu-groups)

<a id="fluent-community-mobile-menu"></a>

## `fluent_community/mobile_menu`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the items in the portal's mobile bottom navigation bar.

Core builds it apart from the sidebar. It takes only `all_feeds` and `spaces` from the main menu group, and uses bundled SVGs when an item has no custom icon. It then adds a profile link for a member with a community profile, or a login link for a logged-out visitor. Items are a flat ordered list with `route` (or `permalink`), `title` and `icon_svg`. Custom icons have already been through the SVG sanitiser. Sanitise any markup you add yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mobileMenuItems` | `array` | Ordered items, each with `route` or `permalink`, `title` and `icon_svg`. |
| 2 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The viewing member's profile, or `null` for a guest. |
| 3 | `$context` | `string` | Render context; `headless` by default. |

**Return:** `array`. The ordered item list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2361` | `$mobileMenuItems` (mixed)<br>`$xprofile` (XProfile)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/mobile_menu', function ($mobileMenuItems, $xprofile, $context) {
    // Change $mobileMenuItems here, using the other arguments if needed...
    return $mobileMenuItems;
}, 10, 3);
```

**Related:** [`fluent_community/main_menu_items`](#fluent-community-main-menu-items)

<a id="fluent-community-settings-menu"></a>

## `fluent_community/settings_menu`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Collects the entries shown in the settings section of the sidebar.

It starts as an empty array, and nothing in either plugin adds to it. The section is therefore absent unless something hooks in. Core reads it once per sidebar build. It reaches the portal as `settingsItems` in `fluent_community/sidebar_menu_groups_config`. The user argument is `false` for a logged-out visitor.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settingsMenu` | `array` | The settings entries. Empty by default. |
| 2 | `$userModel` | `\FluentCommunity\App\Models\User` | The current user, or `false` for a guest. |

**Return:** `array`. The settings entries.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1897` | `[]` (array)<br>`$userModel` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/settings_menu', function ($settingsMenu, $userModel) {
    // Change $settingsMenu here, using the other arguments if needed...
    return $settingsMenu;
}, 10, 2);
```

**Related:** [`fluent_community/sidebar_menu_groups_config`](/hooks/filters/rendering#fluent-community-sidebar-menu-groups-config) · [`fluent_community/main_menu_items`](#fluent-community-main-menu-items)

<a id="fluent-community-space-api-response"></a>

## `fluent_community/space_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the single-space response.

The space has been through `formatSpaceData()` and `fluent_community/space` before the filter runs. It therefore has `permissions`, `membership`, `topics` and `header_links`. For anyone who is not a space admin, it also has `lockscreen_config`, and its links are narrowed to what the viewer may see. A secret space that the viewer is not a member or admin of returns the same 404 as a missing space. The filter never sees it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with a `space` key. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:283` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/space`](/hooks/actions/spaces#fluent-community-space) · [`fluent_community/spaces_api_response`](#fluent-community-spaces-api-response)

<a id="fluent-community-space-groups-api-response"></a>

## `fluent_community/space_groups_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the grouped space tree that the admin space management screen uses.

It returns `groups`, each with its `spaces`, plus `orphaned_spaces` for community and course spaces without a parent group. Community spaces in both lists have been through `formatSpaceData()`. Courses only get their topics attached. The `options_only` request returns a bare `groups` list of IDs and titles and is not filtered.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload: `groups` and `orphaned_spaces`. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:957` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_groups_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/all_spaces_api_response`](#fluent-community-all-spaces-api-response)

<a id="fluent-community-space-page-access-message-html"></a>

## `fluent_community/space_page/access_message_html`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:289` | `$message` (mixed)<br>`$page` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/access_message_html', function ($message, $page) {
    // Change $message here, using the other arguments if needed...
    return $message;
}, 10, 2);
```

<a id="fluent-community-space-page-formatted-page"></a>

## `fluent_community/space_page/formatted_page`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:195` | `$formatted` (mixed)<br>`$page` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/formatted_page', function ($formatted, $page, $user) {
    // Change $formatted here, using the other arguments if needed...
    return $formatted;
}, 10, 3);
```

<a id="fluent-community-space-page-layout-templates"></a>

## `fluent_community/space_page/layout_templates`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:351` | `$templates` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/layout_templates', function ($templates) {
    // Change $templates here...
    return $templates;
}, 10, 1);
```

<a id="fluent-community-space-page-nav-query-limit"></a>

## `fluent_community/space_page/nav_query_limit`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Services/SpacePageHelper.php:514` | `1000` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/nav_query_limit', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-space-page-update-data"></a>

## `fluent_community/space_page/update_data`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SpacePages/Http/Controllers/SpacePageController.php:227` | `$updateData` (mixed)<br>`$page` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_page/update_data', function ($updateData, $page, $all) {
    // Change $updateData here, using the other arguments if needed...
    return $updateData;
}, 10, 3);
```

<a id="fluent-community-space-permalink"></a>

## `fluent_community/space_permalink`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/BaseSpace.php:553` | `$permalink` (mixed)<br>`$this` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_permalink', function ($permalink, $param2) {
    // Change $permalink here, using the other arguments if needed...
    return $permalink;
}, 10, 2);
```

<a id="fluent-community-space-create-data"></a>

## `fluent_community/space/create_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the attributes that a new space is created from.

Core applies it before `Space::create()`, so anything you add must be a real column or a cast attribute. The `settings` are already sanitised and checked against the chosen privacy. `serial` is already the next position in the parent group. The filter takes one argument only. It does not get the request payload, so read the request yourself if you need it. The cover photo, logo, OG image and topics are attached after this array and are not part of it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$spaceData` | `array` | The attributes to create the space with: `title`, `slug`, `privacy`, `description`, `settings`, `parent_id`, `serial`. |

**Return:** `array`. The attribute map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:87` | `array (7 keys: title, slug, privacy, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space/create_data', function ($spaceData) {
    // Change $spaceData here...
    return $spaceData;
}, 10, 1);
```

**Related:** [`fluent_community/space/created`](/hooks/actions/spaces#fluent-community-space-created) · [`fluent_community/space/update_data`](#fluent-community-space-update-data)

<a id="fluent-community-space-join-status-for-private"></a>

## `fluent_community/space/join_status_for_private`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the membership status that a self-service join gives in a space that is not public.

The default is `pending`, which makes the join wait for approval. Return `active` to admit the member at once, for example after a purchase. Nothing in either plugin hooks this filter. Core accepts only `pending` or `active`; any other value becomes `pending`. A `pending` result is refused when the space does not accept join requests (`can_request_join` is not `yes`). Community admins and moderators skip the filter and always join as active. Secret spaces refuse other members before the filter runs. The status decides whether `fluent_community/space/join_requested` or `fluent_community/space/joined` fires.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$status` | `string` | `pending` by default. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space being joined. |
| 3 | `$user` | `\FluentCommunity\App\Models\User` | The joining member. |

**Return:** `string`. `pending` or `active`. Core turns any other value into `pending`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:537` | `'pending'` (string)<br>`$space` (Space)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space/join_status_for_private', function ($status, $space, $user) {
    // Change $status here, using the other arguments if needed...
    return $status;
}, 10, 3);
```

**Related:** [`fluent_community/space/join_requested`](/hooks/actions/spaces#fluent-community-space-join-requested) · [`fluent_community/space/joined`](/hooks/actions/spaces#fluent-community-space-joined)

<a id="fluent-community-space-meta-fields"></a>

## `fluent_community/space/meta_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Collects extra settings sections for a space's settings screen.

It starts as an empty array. Each contributor adds one entry, keyed by a provider slug, with `section_title`, a `settings` array of current values and a `fields` array of form field definitions. On save, the values come back through `fluent_community/space/update_meta_settings_{provider}`, so both must use the same key. Instead of filtering directly, you can use `FluentExtendApi::addMetaBox()`. It wires both sides up for you and works for spaces and courses. If nothing is added, the screen shows no extra settings.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$metaFields` | `array` | Settings sections keyed by provider slug. Empty by default. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space whose settings are shown. |

**Return:** `array`. The sections map. An empty array makes the endpoint return `meta_settings` as `null`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:1134` | `[]` (array)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space/meta_fields', function ($metaFields, $space) {
    // Change $metaFields here, using the other arguments if needed...
    return $metaFields;
}, 10, 2);
```

**Related:** [`fluent_community/course/meta_fields`](/hooks/filters/courses#fluent-community-course-meta-fields)

<a id="fluent-community-space-update-data"></a>

## `fluent_community/space/update_data`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the data that a space is about to be updated with.

Core applies it just before `BaseSpace::updateCustomData()`. The cover photo and logo URLs are already matched to claimed media. The array is the request payload, not a column map: it can hold `topic_ids` and image URLs next to real columns. The same array goes on to `fluent_community/space/updated`. After this filter, core turns an empty `parent_id` into an empty string, which removes the space from its group. A `null` `parent_id` leaves the group unchanged.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The update payload, including non-column keys such as `topic_ids`, `cover_photo` and `logo`. |
| 2 | `$space` | `\FluentCommunity\App\Models\Space` | The space as currently stored. |

**Return:** `array`. The update payload.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:361` | `$data` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space/update_data', function ($data, $space) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/space/updated`](/hooks/actions/spaces#fluent-community-space-updated) · [`fluent_community/space/create_data`](#fluent-community-space-create-data)

<a id="fluent-community-spaces-api-response"></a>

## `fluent_community/spaces_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters two space list responses: the member's own spaces and the spaces directory.

The two call sites return different data. The membership list returns only `spaces`: the community spaces where the member is active, sorted by title. The directory (`discover`) returns a paged `spaces` block plus `execution_time`. It lists public and private spaces and the secret spaces the member belongs to; moderators see all spaces. With `type=joined` it lists only the member's spaces. It also sets the member count to zero where a space hides it from the viewer. `fluent_community/all_spaces_api_response` filters a third endpoint.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | Response payload with `spaces`, and `execution_time` from the directory. |
| 2 | `$requestData` | `array` | The full request parameters. |

**Return:** The response payload array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:41` | `$data` (mixed)<br>`$this->request->all()` (array) |
| Core | `fluent-community/app/Http/Controllers/SpaceController.php:219` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/spaces_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/all_spaces_api_response`](#fluent-community-all-spaces-api-response) · [`fluent_community/space_api_response`](#fluent-community-space-api-response)

<a id="fluent-community-update-lockscreen-settings"></a>

## `fluent_community/update_lockscreen_settings`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 2
- **When it fires:** Filters lock screen settings just before they are saved to a space or a course.

Pro applies it at two endpoints: PUT /spaces/{spaceSlug}/lockscreens and PUT /admin/courses/{course_id}/lockscreens. The second argument is therefore a Space on one path and a Course on the other. Check the model type if the two need different handling. It runs after `LockscreenService::formatLockscreenFields()`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The formatted lock screen fields. |
| 2 | `$target` | `\FluentCommunity\App\Models\BaseSpace` | The Space or Course that the lock screen belongs to. |

**Return:** The lock screen settings array to save.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:506` | `$formattedFields` (mixed)<br>`$course` (Course) |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:532` | `$formattedFields` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/update_lockscreen_settings', function ($settings, $target) {
    // Change $settings here, using the other arguments if needed...
    return $settings;
}, 10, 2);
```

