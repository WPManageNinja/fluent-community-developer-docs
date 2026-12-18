---
title: "Miscellaneous Filters"
description: "Miscellaneous filter hooks for FluentCommunity."
---

# Miscellaneous Filters

27 unique filter hooks currently map to this category, across 32 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community_pro/module_entries`](#fluent-community-pro-module-entries) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Hooks/Handlers/ModuleAssetsHandler.php:164` |
| [`fluent_community/action_query_key`](#fluent-community-action-query-key) | Core | 1 | `fluent-community/app/Services/Helper.php:415` |
| [`fluent_community/add_sitemap_provider`](#fluent-community-add-sitemap-provider) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:24` |
| [`fluent_community/can_use_custom_js`](#fluent-community-can-use-custom-js) | Core <span class="edition-note">(also fired by Pro)</span> | 2 | `fluent-community-pro/app/Services/ProHelper.php:164` |
| [`fluent_community/cloud_storage_strict`](#fluent-community-cloud-storage-strict) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/CloudStorage/StorageHelper.php:66` |
| [`fluent_community/cloudflare_ip_ranges`](#fluent-community-cloudflare-ip-ranges) | Core | 1 | `fluent-community/app/Services/Helper.php:2821` |
| [`fluent_community/content_blocks/dark_mode_selectors`](#fluent-community-content-blocks-dark-mode-selectors) | Core | 1 | `fluent-community/Modules/ContentBlocks/ContentBlocksModule.php:127` |
| [`fluent_community/custom_order_by`](#fluent-community-custom-order-by) | Core | 1 | `fluent-community/app/Models/Feed.php:440` |
| [`fluent_community/getting_started_steps`](#fluent-community-getting-started-steps) | Core | 1 | `fluent-community/app/Services/GettingStartedService.php:107` |
| [`fluent_community/license_grace_period_days`](#fluent-community-license-grace-period-days) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/LicenseController.php:113` |
| [`fluent_community/lock_timeout`](#fluent-community-lock-timeout) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Services/NamedLock.php:33` |
| [`fluent_community/max_execution_time`](#fluent-community-max-execution-time) | Core | 1 | `fluent-community/app/Functions/Utility.php:840` |
| [`fluent_community/max_per_page`](#fluent-community-max-per-page) | Core | 1 | `fluent-community/app/Services/Helper.php:311` |
| [`fluent_community/mcp/single_result_copy`](#fluent-community-mcp-single-result-copy) | Core | 1 | `fluent-community/Modules/Mcp/McpModule.php:172` |
| [`fluent_community/mcp/tools`](#fluent-community-mcp-tools) | Core | 1 | `fluent-community/Modules/Mcp/AbilitiesRegistrar.php:393` |
| [`fluent_community/module_import_map`](#fluent-community-module-import-map) | Core | 1 | `fluent-community/app/Vite.php:167` |
| [`fluent_community/module_scripts`](#fluent-community-module-scripts) | Core | 1 | `fluent-community/app/Vite.php:200` |
| [`fluent_community/powered_by_text`](#fluent-community-powered-by-text) | Core | 1 | `fluent-community/app/Functions/Utility.php:522` |
| [`fluent_community/powered_by_url`](#fluent-community-powered-by-url) | Core | 1 | `fluent-community/app/Functions/Utility.php:549` |
| [`fluent_community/remote_preview_pre_parse`](#fluent-community-remote-preview-pre-parse) | Core | 4 | `fluent-community/app/Services/RemoteUrlParser.php:32` |
| [`fluent_community/search/api_response`](#fluent-community-search-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SearchController.php:33` |
| [`fluent_community/search/providers`](#fluent-community-search-providers) | Core | 1 | `fluent-community/app/Services/Search/SearchService.php:25` |
| [`fluent_community/seo/pre_render`](#fluent-community-seo-pre-render) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/AbstractPortalPreRenderer.php:74` |
| [`fluent_community/text_emoticons`](#fluent-community-text-emoticons) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:533` |
| [`fluent_community/trusted_proxies`](#fluent-community-trusted-proxies) | Core | 1 | `fluent-community/app/Services/Helper.php:2766` |
| [`fluent_community/undeliverable_crm_contact_statuses`](#fluent-community-undeliverable-crm-contact-statuses) | Core | 2 | `fluent-community/app/Services/Helper.php:3326` |
| [`fluent_community/use_content_blocks`](#fluent-community-use-content-blocks) | Core | 1 | `fluent-community/Modules/FeaturesHandler.php:149` |

<a id="fluent-community-pro-module-entries"></a>

## `fluent_community_pro/module_entries`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ModuleAssetsHandler.php:164` | `[]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community_pro/module_entries', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-action-query-key"></a>

## `fluent_community/action_query_key`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Renames the query argument that the portal uses for its own actions.

The default is `fcom_action`. The plugin validates the returned key; it does not cast it. A valid key has 3 to 32 characters, each a lowercase letter, a digit or `_`. It must not match a WordPress query variable or one of the portal's own argument names. The plugin ignores an invalid key without a warning and uses the default. The `FLUENT_COMMUNITY_ACTION_KEY` constant takes priority. When the constant is defined and valid, the filter never runs. A new key does not retire the old one: `fcom_action` keeps working alongside it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$key` | `string` | The query key. `fcom_action` by default. |

**Return:** `string`: ignored unless it passes validation.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:415` | `self::LEGACY_ACTION_KEY` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/action_query_key', function ($key) {
    // Change $key here...
    return $key;
}, 10, 1);
```

**Related:** [`fluent_community/portal_action_auth`](/hooks/actions/rendering#fluent-community-portal-action-auth)

<a id="fluent-community-add-sitemap-provider"></a>

## `fluent_community/add_sitemap_provider`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:24` | `$enableSitemap` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/add_sitemap_provider', function ($enableSitemap) {
    // Change $enableSitemap here...
    return $enableSitemap;
}, 10, 1);
```

<a id="fluent-community-can-use-custom-js"></a>

## `fluent_community/can_use_custom_js`

- **Type:** filter
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 2
- **When it fires:** Decides who may save, see and run the community's custom JavaScript.

The second argument says which of the three the caller asks about: `save`, `ui` or `output`. `output` defaults to true. `save` and `ui` default to whether the current user has `unfiltered_html`. The result is cast to bool. The three contexts are independent, so a callback that returns one value for every context changes all three. `save` is the dangerous one. Pro prints the stored script into the portal footer unescaped, for every visitor. The free plugin defines the check in `Utility::canUseCustomJs()`, but only Pro calls it: for its snippet settings and its footer output.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$allowed` | `bool` | Whether it is allowed. |
| 2 | `$context` | `string` | `save`, `ui` or `output`. |

**Return:** `bool`: cast from the returned value.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/ProHelper.php:164` | `$default` (mixed)<br>`$context` (mixed) |
| Core | `fluent-community/app/Functions/Utility.php:509` | `$default` (mixed)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/can_use_custom_js', function ($allowed, $context) {
    // Change $allowed here, using the other arguments if needed...
    return $allowed;
}, 10, 2);
```

<a id="fluent-community-cloud-storage-strict"></a>

## `fluent_community/cloud_storage_strict`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Decides whether an upload fails when cloud storage cannot take it.

The default is the value of the `FLUENT_COMMUNITY_CLOUD_STORAGE_STRICT` constant, and the result is cast to bool. In strict mode, a failed push deletes the local file and returns an error. Outside strict mode, most failed pushes keep the file on the server instead. Pro reads the filter in two places: once per upload, and once at bootstrap during `plugins_loaded`. Watch the bootstrap reading. With the cloud storage feature off and strict mode on, Pro refuses every upload. A filter added on `init` runs too late to change that branch.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$strict` | `bool` | Whether a failed push fails the upload. False by default. |

**Return:** `bool`: cast from the returned value.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/CloudStorage/StorageHelper.php:66` | `$strict` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/cloud_storage_strict', function ($strict) {
    // Change $strict here...
    return $strict;
}, 10, 1);
```

**Related:** [`fluent_community/cloud_storage_upload_failed`](/hooks/actions/media#fluent-community-cloud-storage-upload-failed)

<a id="fluent-community-cloudflare-ip-ranges"></a>

## `fluent_community/cloudflare_ip_ranges`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets which address ranges the plugin trusts to send Cloudflare's visitor-IP header.

This list decides whether the plugin believes the client-supplied `CF-Connecting-IP` header over the real connecting address. The resulting IP feeds the login rate limit and the certificate check rate limit. If you widen the list, a visitor can choose the IP that the community sees. The filter receives the full published Cloudflare list. A callback that returns only its own ranges replaces the whole list, so return the full list you want. Each entry must be a CIDR block or an exact address; anything else never matches. An empty array turns Cloudflare detection off. The separate trusted-proxy path (`fluent_community/trusted_proxies`) then decides.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$ranges` | `string[]` | CIDR blocks and exact addresses, IPv4 and IPv6. |

**Return:** `string[]`: cast to an array.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2821` | `array (22 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/cloudflare_ip_ranges', function ($ranges) {
    // Change $ranges here...
    return $ranges;
}, 10, 1);
```

**Related:** [`fluent_community/trusted_proxies`](#fluent-community-trusted-proxies)

<a id="fluent-community-content-blocks-dark-mode-selectors"></a>

## `fluent_community/content_blocks/dark_mode_selectors`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lists the CSS selectors that mean "the theme is in dark mode" for content blocks set to follow the theme.

A block's Dark mode setting defaults to Theme. It switches to the community's dark colors when one of these selectors matches the page's `html` element or any ancestor of the block. The defaults are `.dark`, `[data-theme="dark"]`, `[data-color-scheme="dark"]`, `[data-color-mode="dark"]`, `.wp-dark-mode-active`, `.dark-mode` and `.is-dark-theme`. Add the selector your theme uses when it is not on the list. Each selector is used as written in front of the block, so pass one simple selector per entry. Entries that contain `{`, `}` or `;` are dropped. The CSS prints once, with the block stylesheet, only on pages that show a block.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$selectors` | `string[]` | Selectors for the theme's dark mode. |

**Return:** The selector list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/ContentBlocks/ContentBlocksModule.php:127` | `array (7 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/content_blocks/dark_mode_selectors', function ($selectors) {
    // Change $selectors here...
    return $selectors;
}, 10, 1);
```

<a id="fluent-community-custom-order-by"></a>

## `fluent_community/custom_order_by`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Applies a custom sort to the post query for an order key that the built-in sorts do not handle.

The filter runs only for keys you add through `fluent_community/post_order_options`. Before the filter, the scope sorts any key outside that list by newest first. Each of the seven built-in keys has its own branch, which returns before the filter. Your callback receives the query builder and must return a builder. If it returns nothing, the caller gets `null` where it expects a query. Apply ordering only. A `where` clause here changes which posts a viewer sees, with no warning.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$query` | `mixed` | The post query builder, with no ordering applied yet. |
| 2 | `$type` | `string` | The requested sort key. |

**Return:** The query builder. Any other value breaks the caller, because the caller keeps chaining on it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Models/Feed.php:440` | `$query` (mixed)<br>`$type` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/custom_order_by', function ($query, $type) {
    // Change $query here, using the other arguments if needed...
    return $query;
}, 10, 2);
```

**Related:** [`fluent_community/post_order_options`](/hooks/filters/feeds#fluent-community-post-order-options)

<a id="fluent-community-getting-started-steps"></a>

## `fluent_community/getting_started_steps`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Adds, removes or reorders the steps on the getting-started checklist that community admins see.

The service sanitises everything you return again, instead of escaping it later. So it strips markup from a title or a description. It drops a step with no key, no title or a duplicate key, and it drops unknown fields. It keeps an action only when the action is a URL, a portal route or an event name in the expected shape. Otherwise the step shows without a button. A non-array return empties the checklist. Core detects its own steps from site data on every read and never stores them. So a step that you hard-code as done stays done for good. Progress counts only the required steps, so an optional step never holds completion back.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$steps` | `array` | The checklist steps, in display order. |
| 2 | `$userId` | `int` | The admin who views the checklist. |

**Return:** `array`: sanitised again. A non-array empties the list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/GettingStartedService.php:107` | `$steps` (mixed)<br>`$userId` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/getting_started_steps', function ($steps, $userId) {
    // Change $steps here, using the other arguments if needed...
    return $steps;
}, 10, 2);
```

<a id="fluent-community-license-grace-period-days"></a>

## `fluent_community/license_grace_period_days`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/LicenseController.php:113` | `15` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/license_grace_period_days', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-lock-timeout"></a>

## `fluent_community/lock_timeout`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Seconds to wait for a lock another request holds.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$timeout` | `int` | — |
| 2 | `$name` | `string` | — |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Services/NamedLock.php:33` | `self::TIMEOUT` (mixed)<br>`$name` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/lock_timeout', function ($timeout, $name) {
    // Change $timeout here, using the other arguments if needed...
    return $timeout;
}, 10, 2);
```

<a id="fluent-community-max-execution-time"></a>

## `fluent_community/max_execution_time`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the number of seconds a batched background job may run before it stops and continues later.

The default comes from PHP's `max_execution_time`. An unlimited value (`0`) becomes 60. When `ini_get()` is not available, the value is 30. The plugin then caps it at 58 and subtracts three seconds, so a typical site sees 27 or 55. A negative PHP value skips the filter, and the function returns `PHP_INT_MAX`. Background jobs compare their elapsed time against this budget. The email notification jobs queue a new Action Scheduler task when they run over. Space deletion, member content purge, the migrators and several Pro jobs also read it. If you return more than the real PHP limit, PHP can kill a job in the middle of a batch. The job then loses its resume point.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxRunTime` | `int` | Seconds of budget for a batch, already capped and reduced by three. |

**Return:** `int`: seconds. The plugin does not clamp it again, so you must respect the cap and the headroom yourself.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:840` | `$maxRunTime` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_execution_time', function ($maxRunTime) {
    // Change $maxRunTime here...
    return $maxRunTime;
}, 10, 1);
```

**Related:** [`fluent_community_send_daily_digest`](/hooks/actions/emails#fluent-community-send-daily-digest)

<a id="fluent-community-max-per-page"></a>

## `fluent_community/max_per_page`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the ceiling on how many items a paginated portal endpoint returns per page.

The default is 100. `Helper::clampPerPage()` applies it in the feeds and activities endpoints, with `min($maxPerPage, max(1, $perPage))`. The result is cast with `(int)`, and any value below 1 falls back to 100. So you cannot remove the limit by returning nothing; return a large number instead. It bounds only these endpoints. Other list endpoints use the framework's own pagination defaults.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$maxPerPage` | `int` | The per-page ceiling. 100 by default. |

**Return:** `int`: cast to an integer. A value below 1 reverts to 100.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:311` | `100` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/max_per_page', function ($maxPerPage) {
    // Change $maxPerPage here...
    return $maxPerPage;
}, 10, 1);
```

<a id="fluent-community-mcp-single-result-copy"></a>

## `fluent_community/mcp/single_result_copy`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Return false to keep the structured copy of a tool result next to its text copy.

By default, when a result carries both a text copy and a structured copy, the module removes the structured copy. A client then does not show the same answer twice. Return false for a client that reads the structured copy and ignores the text. The filter applies only to FluentCommunity's own MCP endpoint. FluentHub's shared endpoint serves the same tools, and FluentHub shapes those responses itself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$once` | `bool` | Whether to send one copy of the result. True by default. |

**Return:** `bool`: tested for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Mcp/McpModule.php:172` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/mcp/single_result_copy', function ($once) {
    // Change $once here...
    return $once;
}, 10, 1);
```

**Related:** [`fluent_community/mcp/tools`](#fluent-community-mcp-tools)

<a id="fluent-community-mcp-tools"></a>

## `fluent_community/mcp/tools`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Registers MCP tools, so that an add-on can expose its own abilities to AI agents.

The array starts empty: core's own tools are not passed through it. The registrar validates each entry before it keeps it. The name must be a string that starts with `fluent-community/`. The definition needs a label, a description, an array input schema and a callable. `requires` must be one of `manager`, `moderator`, `site_admin` or `course_creator`. The registrar drops an entry that fails any check, without a warning. The only sign is the missing tool in the count on the settings screen. Core's own names always win, so you cannot replace a core tool. Two add-ons can still overwrite each other, and the later one wins. On every call, a registered tool goes through core's full check chain: the gate, the feature flag, the role, then parameter validation.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$definitions` | `array` | Tool name => definition. Empty by default. |

**Return:** `array`: cast to an array, then validated entry by entry.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Mcp/AbilitiesRegistrar.php:393` | `[]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/mcp/tools', function ($definitions) {
    // Change $definitions here...
    return $definitions;
}, 10, 1);
```

**Related:** [`fluent_community/mcp/single_result_copy`](#fluent-community-mcp-single-result-copy)

<a id="fluent-community-module-import-map"></a>

## `fluent_community/module_import_map`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Bare module specifiers add-ons may import on FluentCommunity pages.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$imports` | `array` | Map of bare specifier => absolute URL. |
| 2 | `$runtime` | `string` | 'portal' or 'admin'. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Vite.php:167` | `$imports` (mixed)<br>`$runtime` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/module_import_map', function ($imports, $runtime) {
    // Change $imports here, using the other arguments if needed...
    return $imports;
}, 10, 2);
```

<a id="fluent-community-module-scripts"></a>

## `fluent_community/module_scripts`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Module scripts of add-ons built on the shared runtime.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scripts` | `array` | Map of handle => ['url' => string]. No query string in the URL: the page appends ?ver= to every script. |
| 2 | `$runtime` | `string` | 'portal' or 'admin'. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Vite.php:200` | `[]` (array)<br>`$runtime` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/module_scripts', function ($scripts, $runtime) {
    // Change $scripts here, using the other arguments if needed...
    return $scripts;
}, 10, 2);
```

<a id="fluent-community-powered-by-text"></a>

## `fluent_community/powered_by_text`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Changes the "Powered by FluentCommunity" wording in the portal sidebar and in emails.

The second argument says which of the two is being rendered. The email default is left untranslated on purpose, while the portal default is translated. Every call site escapes the result as plain text, so you cannot inject markup or a second link through it. In the portal, the text shows only when the `show_powered_by` customization is on, and only to users who are not site admins. A site admin sees a different block, so test the filter while logged out of an admin account. In email, the filter runs once for each email composed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$text` | `string` | The wording. |
| 2 | `$context` | `string` | `portal` or `email`. |

**Return:** `string`: cast, then escaped as plain text.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:522` | `$default` (mixed)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/powered_by_text', function ($text, $context) {
    // Change $text here, using the other arguments if needed...
    return $text;
}, 10, 2);
```

**Related:** [`fluent_community/powered_by_url`](#fluent-community-powered-by-url)

<a id="fluent-community-powered-by-url"></a>

## `fluent_community/powered_by_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Changes where the "Powered by FluentCommunity" link points.

The URL arrives with its campaign arguments already applied, and the filter also receives those arguments. Unlike the text filter, it has no context argument. The campaign source is the only way to tell the portal footer from an email footer. The site's own affiliate reference (`ref`) is already in the URL, so a new URL drops that attribution. Every call site escapes the result as a URL. The filter does not change the product links elsewhere in the plugin.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$url` | `string` | The link, with campaign arguments applied. |
| 2 | `$params` | `array` | The campaign arguments used. |

**Return:** `string`: cast, then escaped as a URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:549` | `add_query_arg($params, $url)` (mixed)<br>`$params` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/powered_by_url', function ($url, $params) {
    // Change $url here, using the other arguments if needed...
    return $url;
}, 10, 2);
```

**Related:** [`fluent_community/powered_by_text`](#fluent-community-powered-by-text)

<a id="fluent-community-remote-preview-pre-parse"></a>

## `fluent_community/remote_preview_pre_parse`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 4
- **When it fires:** Short-circuits a link preview lookup before any request leaves the site.

Return null to let the lookup go ahead. Every caller compares the result strictly against null. So any other value counts as handled, including false, an empty string or an empty array. What a non-null value means depends on the caller. The main parser returns your value to its caller as the preview. The iframe-thumbnail path reads only an `image` key from it. The block editor's preview proxy treats any non-null value as a refusal and answers 404. So a preview array also makes that proxy answer 404.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$pre` | `null&#124;array&#124;false&#124;\WP_Error` | Null to continue. Any other value counts as handled. |
| 2 | `$url` | `string` | The URL being previewed. |

**Return:** `null|array|false|\WP_Error`: compared strictly against null.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/RemoteUrlParser.php:32` | `null` (mixed)<br>`$url` (mixed) |
| Core | `fluent-community/app/Services/RemoteUrlParser.php:92` | `null` (mixed)<br>`$src` (mixed) |
| Core | `fluent-community/Modules/FeaturesHandler.php:115` | `null` (mixed)<br>`$params['url']` (array) |
| Core | `fluent-community/Modules/Integrations/FluentPlayer/Bootstrap.php:462` | `null` (mixed)<br>`$media['url']` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/remote_preview_pre_parse', function ($pre, $url) {
    // Change $pre here, using the other arguments if needed...
    return $pre;
}, 10, 2);
```

**Related:** [`fluent_community/oembed_cache_ttl`](/hooks/filters/media#fluent-community-oembed-cache-ttl) · [`fluent_community/preview_metadata_pre_fetch`](/hooks/filters/media#fluent-community-preview-metadata-pre-fetch)

<a id="fluent-community-search-api-response"></a>

## `fluent_community/search/api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the whole global search response, after every requested provider has run.

The controller returns the filtered value to the client as it is, with no reshaping or validation. `results` is an object, not an array, so an empty result set serialises as `{}`. A filter that treats it as an array fails. The filter also runs for a query that is too short to search. In that case `results` is empty and no provider ran. You can add keys, but the portal ignores them. The portal sends several requests during one search session, so the filter does not run once per user search.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | `results` (an object keyed by type), `terms`, and `execution_time` in seconds. |
| 2 | `$query` | `\FluentCommunity\App\Services\Search\SearchQuery` | The parsed query, with its trimmed text and extracted terms. |
| 3 | `$types` | `string[]` | The result types that the request asked for. |

**Return:** `array`: returned to the client unchanged.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SearchController.php:33` | `array (3 keys: results, terms, execution_time)` (array)<br>`$query` (mixed)<br>`$types` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/search/api_response', function ($response, $query, $types) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 3);
```

**Related:** [`fluent_community/search/providers`](#fluent-community-search-providers)

<a id="fluent-community-search-providers"></a>

## `fluent_community/search/providers`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Registers the result types that global search can answer, each with the callable that answers it.

Each key is the type name that the client asks for. The callable receives the parsed query, the user or null, and the request arguments (`limit`, `page`, `space` and `sort`). Core registers posts, comments, people and spaces. The course module adds courses through this same filter. The service drops entries that are not callable, without a warning. If you return anything other than an array, search is turned off, core types included. The controller sanitises the requested type names with `sanitize_key()`, so a key with uppercase letters can never match. A provider runs only when the request asks for its type. It must apply the caller's own visibility rules, because guests can reach search when the community's access level is public.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$providers` | `array` | Type name => callable(SearchQuery $query, User|null $user, array $args). |

**Return:** `array`: entries that are not callable are dropped. A non-array turns search off.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Search/SearchService.php:25` | `array (4 keys: posts, comments, people, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/search/providers', function ($providers) {
    // Change $providers here...
    return $providers;
}, 10, 1);
```

**Related:** [`fluent_community/search/api_response`](#fluent-community-search-api-response)

<a id="fluent-community-seo-pre-render"></a>

## `fluent_community/seo/pre_render`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/AbstractPortalPreRenderer.php:74` | `true` (bool)<br>`$this->routeName()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/pre_render', function ($param1, $routeName) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 2);
```

<a id="fluent-community-text-emoticons"></a>

## `fluent_community/text_emoticons`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Turns the conversion of typed text emoticons into emoji in the portal on or off.

The default follows the emoji module: the conversion is on when the module is on. The portal gets the value in `portal_vars`. It reads the value once when it boots, not per message.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether the emoji module is on. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:533` | `Helper::isFeatureEnabled('emoji_module')` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/text_emoticons', function ($enabled) {
    // Change $enabled here...
    return $enabled;
}, 10, 1);
```

<a id="fluent-community-trusted-proxies"></a>

## `fluent_community/trusted_proxies`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2766` | `[ '127.0.0.1' ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/trusted_proxies', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-undeliverable-crm-contact-statuses"></a>

## `fluent_community/undeliverable_crm_contact_statuses`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** FluentCRM contact statuses that FluentCommunity treats as undeliverable. Emails to contacts with these statuses are skipped for notification emails.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$statuses` | `array` | Contact statuses to skip. Default: bounced, complained, spammed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:3326` | `[ 'bounced', 'complained', 'spammed' ]` (array) |
| Core | `fluent-community/app/Services/Helper.php:3350` | `[ 'bounced', 'complained', 'spammed' ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/undeliverable_crm_contact_statuses', function ($statuses) {
    // Change $statuses here...
    return $statuses;
}, 10, 1);
```

<a id="fluent-community-use-content-blocks"></a>

## `fluent_community/use_content_blocks`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Decides whether FluentCommunity registers its content blocks and the `[fluent_community]` shortcode.

Return `false` to leave out all five blocks (Community Posts, Community Spaces, Course Catalog, Course Outline and Course Card) and the shortcode. The filter runs once, when the plugin loads its modules on `plugins_loaded`. So add the callback in a plugin or a must-use plugin. A theme's `functions.php` loads too late. Pages that already contain the blocks then show nothing for them. The course blocks also need the course module to be on, whatever this filter returns.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | — |

**Return:** `true` (default) to register the blocks and the shortcode, `false` to skip them.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/FeaturesHandler.php:149` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/use_content_blocks', function ($enabled) {
    // Change $enabled here...
    return $enabled;
}, 10, 1);
```

