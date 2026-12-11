---
title: "Rendering Filters"
description: "Rendering filter hooks for FluentCommunity."
---

# Rendering Filters

44 unique filter hooks currently map to this category, across 46 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_com_editor/asset_listed_slugs`](#fluent-com-editor-asset-listed-slugs) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:661` |
| [`fluent_com_editor/skip_no_conflict`](#fluent-com-editor-skip-no-conflict) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:655` |
| [`fluent_community/allowed_block_types`](#fluent-community-allowed-block-types) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:904` |
| [`fluent_community/allowed_html_tags`](#fluent-community-allowed-html-tags) | Core | 1 | `fluent-community/app/Services/CustomSanitizer.php:561` |
| [`fluent_community/app_route_paths`](#fluent-community-app-route-paths) | Core | 1 | `fluent-community/app/Services/Helper.php:1073` |
| [`fluent_community/app_vars_api_response`](#fluent-community-app-vars-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/OptionController.php:25` |
| [`fluent_community/asset_listed_slugs`](#fluent-community-asset-listed-slugs) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:715` |
| [`fluent_community/base_url`](#fluent-community-base-url) | Core | 1 | `fluent-community/app/Services/Helper.php:362` |
| [`fluent_community/block_editor_context`](#fluent-community-block-editor-context) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:139` |
| [`fluent_community/block_editor_post_types`](#fluent-community-block-editor-post-types) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:30` |
| [`fluent_community/block_editor_settings`](#fluent-community-block-editor-settings) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:892` |
| [`fluent_community/date_time_i18n`](#fluent-community-date-time-i18n) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:596` |
| [`fluent_community/default_theme_mode`](#fluent-community-default-theme-mode) | Core | 1 | `fluent-community/app/Services/Helper.php:184` |
| [`fluent_community/editor_i18n_strings`](#fluent-community-editor-i18n-strings) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:536` |
| [`fluent_community/error_page_custom_css`](#fluent-community-error-page-custom-css) | Core | 1 | `fluent-community/app/Views/error_page.php:22` |
| [`fluent_community/general_portal_vars`](#fluent-community-general-portal-vars) | Core | 2 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:828` |
| [`fluent_community/header_vars`](#fluent-community-header-vars) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1375` |
| [`fluent_community/image_size_names_choose`](#fluent-community-image-size-names-choose) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:541` |
| [`fluent_community/is_rtl`](#fluent-community-is-rtl) | Core | 1 | `fluent-community/app/Services/Helper.php:30` |
| [`fluent_community/is_supported_theme`](#fluent-community-is-supported-theme) | Core | 2 | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:36` |
| [`fluent_community/portal_data_vars`](#fluent-community-portal-data-vars) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1126` |
| [`fluent_community/portal_notices`](#fluent-community-portal-notices) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:496` |
| [`fluent_community/portal_page_headless`](#fluent-community-portal-page-headless) | Core | 1 | `fluent-community/app/Services/Helper.php:158` |
| [`fluent_community/portal_page_meta`](#fluent-community-portal-page-meta) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:979` |
| [`fluent_community/portal_route_type`](#fluent-community-portal-route-type) | Core | 1 | `fluent-community/app/Services/Helper.php:148` |
| [`fluent_community/portal_settings_menu_items`](#fluent-community-portal-settings-menu-items) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalSettingsHandler.php:70` |
| [`fluent_community/portal_supported_query_params`](#fluent-community-portal-supported-query-params) | Core | 1 | `fluent-community/app/Services/Helper.php:2958` |
| [`fluent_community/portal_vars`](#fluent-community-portal-vars) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:495` |
| [`fluent_community/pro_upgrade_base_url`](#fluent-community-pro-upgrade-base-url) | Core | 1 | `fluent-community/app/Functions/Utility.php:576` |
| [`fluent_community/render_default_touch_icon`](#fluent-community-render-default-touch-icon) | Core | 1 | `fluent-community/app/Views/portal_page.php:30` |
| [`fluent_community/rendering_feed_model`](#fluent-community-rendering-feed-model) | Core | 1 | `fluent-community/app/Services/FeedsHelper.php:1524` |
| [`fluent_community/seo/comment_limit`](#fluent-community-seo-comment-limit) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/FeedComments.php:37` |
| [`fluent_community/seo/pre_render_comment_limit`](#fluent-community-seo-pre-render-comment-limit) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/AbstractPortalPreRenderer.php:428` |
| [`fluent_community/seo/pre_render_feed_count`](#fluent-community-seo-pre-render-feed-count) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SpacePreRenderer.php:157` |
| [`fluent_community/seo/pre_render_max_page`](#fluent-community-seo-pre-render-max-page) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SpacePreRenderer.php:150` |
| [`fluent_community/sidebar_menu_groups_config`](#fluent-community-sidebar-menu-groups-config) | Core | 1 | `fluent-community/app/Functions/Utility.php:1904` |
| [`fluent_community/sidebar_menu_html_api_response`](#fluent-community-sidebar-menu-html-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/OptionController.php:80` |
| [`fluent_community/skip_no_conflict`](#fluent-community-skip-no-conflict) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:703` |
| [`fluent_community/space_header_links`](#fluent-community-space-header-links) | Core | 1 | `fluent-community/app/Services/SpaceMenuService.php:119` |
| [`fluent_community/template_slug`](#fluent-community-template-slug) | Core | 1 | `fluent-community/Modules/Theming/TemplateLoader.php:75` |
| [`fluent_community/use_editor_block`](#fluent-community-use-editor-block) | Core | 1 | `fluent-community/Modules/FeaturesHandler.php:139` |
| [`fluent_community/will_render_default_sidebar_items`](#fluent-community-will-render-default-sidebar-items) | Core | 1 | `fluent-community/app/Views/portal/main_sidebar.php:35` |
| [`fluent_communuty/add_sitemap_provider`](#fluent-communuty-add-sitemap-provider) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:23` |
| [`fluent_communuty/block_templates_post_types`](#fluent-communuty-block-templates-post-types) | Core | 1 | `fluent-community/Modules/Gutenberg/EditorBlock.php:94` |

<a id="fluent-com-editor-asset-listed-slugs"></a>

## `fluent_com_editor/asset_listed_slugs`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the URL fragments that exempt a script from the lesson editor's no-conflict mode.

This filter affects scripts only. Stylesheets use the hook with the other prefix, `fluent_community/asset_listed_slugs`, so this one does nothing for CSS. Core joins the list into a regular expression and matches it against every enqueued script URL under the plugins and themes directories. Core dequeues any script that does not match and forces its `script_loader_src` to `false`. Core appends `\/fluent-community(-pro)?\/` after the filter, so you cannot remove it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$approvedSlugs` | `array` | Regular-expression fragments matched against script URLs, for example `\/gutenberg\/`. |

**Return:** `array`: fragments that core deduplicates and joins with `|` into one pattern. So each entry must be regex-safe.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:661` | `[ '\/gutenberg\/', ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_com_editor/asset_listed_slugs', function ($approvedSlugs) {
    // Change $approvedSlugs here...
    return $approvedSlugs;
}, 10, 1);
```

**Related:** [`fluent_com_editor/skip_no_conflict`](#fluent-com-editor-skip-no-conflict) · [`fluent_community/asset_listed_slugs`](#fluent-community-asset-listed-slugs)

<a id="fluent-com-editor-skip-no-conflict"></a>

## `fluent_com_editor/skip_no_conflict`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the lesson editor's no-conflict sweep runs at all.

Return `true`, and core registers neither the script pass nor the stylesheet pass. Every third-party asset then stays enqueued on the editor screen. This is the wider of the two escape hatches. `fluent_community/skip_no_conflict` spares only stylesheets, and it never runs when this filter returns `true`. This hook keeps the old `fluent_com_editor/` prefix; the stylesheet-only hook uses `fluent_community/`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isSkip` | `bool` | Whether to leave every third-party script and stylesheet enqueued. `false` by default. |

**Return:** `bool`: core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:655` | `false` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_com_editor/skip_no_conflict', function ($isSkip) {
    // Change $isSkip here...
    return $isSkip;
}, 10, 1);
```

**Related:** [`fluent_com_editor/asset_listed_slugs`](#fluent-com-editor-asset-listed-slugs) · [`fluent_community/skip_no_conflict`](#fluent-community-skip-no-conflict)

<a id="fluent-community-allowed-block-types"></a>

## `fluent_community/allowed_block_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters which block types the block editor allows for lessons, lock screens and pages.

The list is an allowlist. A block that is not named is unavailable, even if it is registered. So third-party blocks must be added here to appear in the inserter. Removing a type hides it from the inserter, but lessons that already contain it keep it. The list becomes the `allowedBlockTypes` key of the object that `fluent_community/block_editor_settings` filters. So that hook can override this one. The MCP block guide reads the same list.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$blockTypes` | `array` | Flat list of block names such as `core/paragraph`, `core/image`, `core/embed`. |

**Return:** `array`: a flat list of block names.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:904` | `array (32 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/allowed_block_types', function ($blockTypes) {
    // Change $blockTypes here...
    return $blockTypes;
}, 10, 1);
```

**Related:** [`fluent_community/block_editor_settings`](#fluent-community-block-editor-settings)

<a id="fluent-community-allowed-html-tags"></a>

## `fluent_community/allowed_html_tags`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the `wp_kses` tag allowlist used for embed and rich media HTML.

The base list is `wp_kses_allowed_html('post')` plus a narrow `iframe` entry. The call site documents two omissions on purpose. There is no `<style>` element, because kses never filters the text inside one. There is no `srcdoc` attribute on iframes, because a `srcdoc` iframe without a sandbox is same-origin with the portal. If you add either back, anyone who can write embed markup can inject script or CSS.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$tags` | `array` | The kses allowlist: tag names mapped to allowed attribute maps. |

**Return:** `array`: a kses allowlist. It goes straight to `wp_kses()`, so keep the nested shape.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/CustomSanitizer.php:561` | `$tags` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/allowed_html_tags', function ($tags) {
    // Change $tags here...
    return $tags;
}, 10, 1);
```

<a id="fluent-community-app-route-paths"></a>

## `fluent_community/app_route_paths`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the first URL segments that count as portal routes.

Routing uses this list only when the portal is mounted at the site root. With a portal slug, the rewrite rules do the matching. On a root install, a segment missing from the list returns the theme's 404 instead of loading the SPA. So a segment you add through `fluent_community/rendering_path_ssr_{pathParts}` usually needs to be added here too. The FluentCart checkout does this. Core also uses the list to reserve names: an auth path slug or the FluentEvent route slug cannot take a listed segment. On root-mounted installs, the list also reaches the front end as `portal_vars.portal_paths`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$paths` | `array` | Flat list of first-segment slugs such as `members`, `courses`, `u`, `post`, `admin`. |

**Return:** `array`: a flat, non-associative list of segments. On a root install, removing a default segment makes that portal section unreachable.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:1073` | `array (16 items)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/app_route_paths', function ($paths) {
    // Change $paths here...
    return $paths;
}, 10, 1);
```

**Related:** [`fluent_community/rendering_path_ssr_{pathParts}`](/hooks/actions/rendering#fluent-community-rendering-path-ssr-pathParts) · [`fluent_community/portal_supported_query_params`](#fluent-community-portal-supported-query-params)

<a id="fluent-community-app-vars-api-response"></a>

## `fluent_community/app_vars_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the endpoint the SPA uses to refresh its bootstrap data without a page reload.

The `appVars` key is a fresh run of `PortalHandler::appVars()`. It is the same payload as `fluent_community/portal_vars`, but the controller removes the `rest` key. Anything you add through `fluent_community/portal_vars` is already here. Use this filter only for keys that should exist on the refresh path but not in the first page render.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `appVars` and `menu_links_groups`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/OptionController.php:25` | `$data` (mixed)<br>`$this->request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/app_vars_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/portal_vars`](#fluent-community-portal-vars) · [`fluent_community/sidebar_menu_html_api_response`](#fluent-community-sidebar-menu-html-api-response)

<a id="fluent-community-asset-listed-slugs"></a>

## `fluent_community/asset_listed_slugs`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the URL fragments that exempt a stylesheet from the lesson editor's no-conflict mode.

This filter affects stylesheets only. Core joins the list into a regular expression and matches it against every enqueued stylesheet URL under the plugins and themes directories. Core dequeues any stylesheet that does not match, so third-party CSS cannot break the editor. Core appends `\/fluent-community(-pro)?\/` after the filter, so you cannot remove it. The plugin's own stylesheets and Pro's always stay. Scripts use the hook with the other prefix, `fluent_com_editor/asset_listed_slugs`. This one does nothing for JavaScript.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$approvedSlugs` | `array` | Regular-expression fragments matched against stylesheet URLs, for example `\/gutenberg\/`. |

**Return:** `array`: fragments that core deduplicates and joins with `|` into one pattern. So each entry must be regex-safe.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:715` | `[ '\/gutenberg\/', ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/asset_listed_slugs', function ($approvedSlugs) {
    // Change $approvedSlugs here...
    return $approvedSlugs;
}, 10, 1);
```

**Related:** [`fluent_community/skip_no_conflict`](#fluent-community-skip-no-conflict)

<a id="fluent-community-base-url"></a>

## `fluent_community/base_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the absolute base URL that every portal link is built from.

The default is `home_url()` joined with the portal slug. Core runs the result through `rtrim()` before it appends the path, so a trailing slash does no harm. Core calls `Helper::baseUrl()` on nearly every request, so keep the callback cheap and free of side effects. When the routing type is `hash`, core appends the path after a `#`. Changing the host here does not change the rewrite rules. So an off-site value gives links that no longer resolve.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$baseUrl` | `string` | The portal base URL, `home_url()` plus the portal slug by default. |

**Return:** `string`: an absolute URL. Core trims trailing slashes.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:362` | `home_url(self::getPortalSlug())` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/base_url', function ($baseUrl) {
    // Change $baseUrl here...
    return $baseUrl;
}, 10, 1);
```

**Related:** [`fluent_community/portal_slug`](/hooks/filters/settings#fluent-community-portal-slug) · [`fluent_community/portal_route_type`](#fluent-community-portal-route-type)

<a id="fluent-community-block-editor-context"></a>

## `fluent_community/block_editor_context`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:139` | `array (6 keys: has_access, post_type, has_content, …)` (array)<br>`$context` (mixed)<br>`$data` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/block_editor_context', function ($param1, $context, $data) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 3);
```

<a id="fluent-community-block-editor-post-types"></a>

## `fluent_community/block_editor_post_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:30` | `array (2 keys: fcom-dummy, fcom-lockscreen)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/block_editor_post_types', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-block-editor-settings"></a>

## `fluent_community/block_editor_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the complete settings object passed to the isolated block editor.

Core applies it last, after it merges in the editor styles, resolved assets, default styles and image sizes. So a callback sees the final object. The second argument is the editor context, such as `course_lesson`, `space_page` or one an add-on registered. Pro's email customizer uses it for its own context. The keys match the ones core Gutenberg expects: colour and font-size palettes, `allowedBlockTypes`, the placeholder strings and the `disableCustom*` switches. `@wordpress/block-editor` reads them in an iframe, not the WordPress editor. So standard `block_editor_settings_all` callbacks do not apply here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$editorSettings` | `array` | The editor settings object, including `styles`, `imageSizes`, `allowedBlockTypes` and the palettes. |

**Return:** `array`: the settings object, JSON-encoded into the editor page.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:892` | `$editor_settings` (mixed)<br>`$this->editorContext` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/block_editor_settings', function ($editorSettings) {
    // Change $editorSettings here...
    return $editorSettings;
}, 10, 1);
```

**Related:** [`fluent_community/allowed_block_types`](#fluent-community-allowed-block-types) · [`fluent_community/editor_i18n_strings`](#fluent-community-editor-i18n-strings)

<a id="fluent-community-date-time-i18n"></a>

## `fluent_community/date_time_i18n`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the date and time localisation strings passed to the portal front end.

The payload reaches the front end as `fluentComAdmin.dateTime18n`. The `weekdays`, `months`, `weekdaysShort`, `monthsShort` and `weekdaysMin` entries are lists joined with `_`. `src/app.js` splits them on `_` to build the Day.js locale. Keep both the separator and the order, or dates get the wrong labels. `relativeTime` and `relativeTimeMobile` are Day.js relative-time formats. `start_of_week` is the WordPress `start_of_week` option as an integer. The text values are already translated through the `fluent-community` text domain. The Element Plus locale strings (`pagination`, `table`, `datepicker` and others) are in the separate `el_i18n` key, and this filter does not see them.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$strings` | `array` | The localisation payload, with the keys described above. |

**Return:** `array`: the payload, with the existing keys kept. Core does not fill in missing keys.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:596` | `array (7 keys: /* translators: weekday. Please keep the serial and format */ 'weekdays', /* translators: Months Please keep the serial and format*/ 'months', /* translators: weekday short Please keep the serial and format*/ 'weekdaysShort', …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/date_time_i18n', function ($strings) {
    // Change $strings here...
    return $strings;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](#fluent-community-portal-vars)

<a id="fluent-community-default-theme-mode"></a>

## `fluent_community/default_theme_mode`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the theme mode a visitor sees before they choose one.

Core checks the stored setting against `light`, `dark` and `system` before the filter runs. It does not check the value you return. Any other value goes to the front end as is, and the pre-paint script then shows light. At runtime the host-theme cookie wins first, then the viewer's own stored pick, then this value. So it only affects visitors who have not chosen yet.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$mode` | `string` | `light`, `dark` or `system`. `light` by default. |

**Return:** `string`: one of `light`, `dark`, `system`. Unknown values behave as `light`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:184` | `$mode` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_theme_mode', function ($mode) {
    // Change $mode here...
    return $mode;
}, 10, 1);
```

**Related:** [`fluent_community/has_color_scheme`](/hooks/filters/settings#fluent-community-has-color-scheme) · [`fluent_community/general_portal_vars`](#fluent-community-general-portal-vars)

<a id="fluent-community-editor-i18n-strings"></a>

## `fluent_community/editor_i18n_strings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the translated strings passed to the lesson editor's JavaScript.

It is a map keyed by English text. Each key is the source string, and each value is its translation through the `fluent-community` text domain. The editor looks strings up by the English key. If you rename a key, the lookup fails and the editor shows the untranslated text. So change values, not keys.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$strings` | `array` | Source string mapped to translated string. |

**Return:** `array`: the string map, with the original keys intact.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:536` | `$strings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/editor_i18n_strings', function ($strings) {
    // Change $strings here...
    return $strings;
}, 10, 1);
```

**Related:** [`fluent_community/block_editor_settings`](#fluent-community-block-editor-settings)

<a id="fluent-community-error-page-custom-css"></a>

## `fluent_community/error_page_custom_css`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters CSS added to the standalone error page.

The error page is the minimal document shown, for example, for a pending join request, a deactivated account or a denied role. It loads none of the portal stylesheets, so this filter is its only styling hook. The default is an empty string. Core runs the return value through `wp_strip_all_tags()` and prints it inside a `<style>` block. So any markup in it is dropped, not escaped.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$css` | `string` | CSS to inline. Empty by default. |

**Return:** `string`: CSS text. An empty or falsy value leaves out the `<style>` block.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/error_page.php:22` | `''` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/error_page_custom_css', function ($css) {
    // Change $css here...
    return $css;
}, 10, 1);
```

<a id="fluent-community-general-portal-vars"></a>

## `fluent_community/general_portal_vars`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters the small configuration object shared by the portal scripts that are not part of the SPA.

Core localises it as `fcom_portal_general` for the `portal_general.js` bundle. That bundle handles the sidebar toggle, group collapsing and the dark-mode switch. The filter runs at two very different call sites. `PortalHandler::getGlobalScriptVars()` builds the full array. `Helper::renderColorSchemePrePaintScript()` passes a one-key array, only to read `color_switch_cookie_name`. So a callback must not assume the other keys exist. Core uses it to adopt the Blocksy and Kadence dark-mode cookies. That is how the portal follows the host theme's mode switch. Pro's PWA module also adds its keys here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$vars` | `array` | Configuration keys such as `scope`, `theme`, `has_color_scheme`, `default_theme_mode`, `color_switch_cookie_name`. Only `color_switch_cookie_name` is always present. |

**Return:** `array`: the configuration object.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:828` | `array (10 keys: scope, theme, default_color, …)` (array) |
| Core | `fluent-community/app/Services/Helper.php:197` | `[ 'color_switch_cookie_name' => '' ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/general_portal_vars', function ($vars) {
    // Change $vars here...
    return $vars;
}, 10, 1);
```

**Related:** [`fluent_community/default_theme_mode`](#fluent-community-default-theme-mode) · [`fluent_community/has_color_scheme`](/hooks/filters/settings#fluent-community-has-color-scheme)

<a id="fluent-community-header-vars"></a>

## `fluent_community/header_vars`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the data that the portal header template renders with.

Core applies it in `PortalHandler::getPortalHeader()`, just before the `portal.header` view runs. Use it to swap the logo, its link target or the main menu without editing the template. An empty `menuItems` removes the whole centre `<nav>`; core does this on admin routes. `auth` is the viewer's `XProfile` or `null`. Core loads the profile only when the viewer passes the portal access check.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$vars` | `array` | Header data: `portal_url`, `logo`, `white_logo`, `logo_permalink`, `site_title`, `profile_url`, `auth`, `auth_url`, `menuItems`, `context`. |

**Return:** `array`: the header data. The template reads `logo`, `site_title` and `menuItems` directly, so keep them defined.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1375` | `array (10 keys: portal_url, logo, white_logo, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/header_vars', function ($vars) {
    // Change $vars here...
    return $vars;
}, 10, 1);
```

**Related:** [`fluent_community/main_menu_items`](/hooks/filters/spaces#fluent-community-main-menu-items) · [`fluent_community/after_header_menu`](/hooks/actions/rendering#fluent-community-after-header-menu)

<a id="fluent-community-image-size-names-choose"></a>

## `fluent_community/image_size_names_choose`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the image sizes offered in the lesson editor's image block.

It is FluentCommunity's own version of the WordPress `image_size_names_choose` filter, and it is separate from it. Sizes you add to the WordPress filter do not appear here. Core turns the map into the `imageSizes` list that the block editor expects. So keys must be registered image size slugs. A slug with no registered size gives an option that loads the full-size image.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$sizeNames` | `array` | Image size slug mapped to display label: `thumbnail`, `medium`, `large`, `full`. |

**Return:** `array`: an associative map of size slug to label.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:541` | `array( 'thumbnail' => __('Thumbnail', 'fluent-community'), 'medium' => __('Me…` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/image_size_names_choose', function ($sizeNames) {
    // Change $sizeNames here...
    return $sizeNames;
}, 10, 1);
```

**Related:** [`fluent_community/block_editor_settings`](#fluent-community-block-editor-settings)

<a id="fluent-community-is-rtl"></a>

## `fluent_community/is_rtl`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether FluentCommunity renders in right-to-left mode.

The default is WordPress `is_rtl()`. The value decides which build of every stylesheet loads. The RTL builds are separate files; nothing flips at runtime. On the standalone portal page, it also adds a `direction: rtl` rule. Core reads it while it resolves assets, so filter it early. Changing it after the head has rendered has no effect.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isRtl` | `bool` | Whether to use the RTL assets. WordPress `is_rtl()` by default. |

**Return:** `bool`: core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:30` | `is_rtl()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/is_rtl', function ($isRtl) {
    // Change $isRtl here...
    return $isRtl;
}, 10, 1);
```

<a id="fluent-community-is-supported-theme"></a>

## `fluent_community/is_supported_theme`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters whether the active theme lays out its own content well enough inside the community frame.

Only the boolean matters. `true` puts the `fcom_supported_wp_content` class on the content column. `false` uses `fcom_wp_content fcom_fallback_wp_content`, which adds the plugin's own padding and width rules. It defaults to `false` for every theme. That includes the themes that `fluent_community/theme_content` has a dedicated renderer for. So you must opt in to declare your theme supported. It fires in both frame templates.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isSupported` | `bool` | Whether the theme handles the frame content area itself. `false` by default. |
| 2 | `$themeName` | `string` | The active theme's directory slug, from `get_option('template')`. |

**Return:** `bool`: core checks it for truthiness; only the class name changes.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:36` | `false` (bool)<br>`$fluentCommunityThemeName` (mixed) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:36` | `false` (bool)<br>`$fluentCommunityThemeName` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/is_supported_theme', function ($isSupported, $themeName) {
    // Change $isSupported here, using the other arguments if needed...
    return $isSupported;
}, 10, 2);
```

**Related:** [`fluent_community/theme_content`](/hooks/actions/rendering#fluent-community-theme-content) · [`fluent_community/template_slug`](#fluent-community-template-slug)

<a id="fluent-community-portal-data-vars"></a>

## `fluent_community/portal_data_vars`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the render payload for a portal page: title, meta, asset lists and inline JavaScript variables.

This is the server-side partner of `fluent_community/portal_vars`. The payload already holds that data under `js_vars.fluentComAdmin`. Use this filter to add a stylesheet or module script to the portal, because headless rendering ignores `wp_enqueue_style()`. Add entries to the `css_files` and `js_files` maps. Key each entry by handle, with a `url` (and `deps` for scripts). When `route_group` is `admin`, core swaps the whole bundle for the admin application here. The lesson video gate adds its tracker at priority 11, and Pro adds its module styles at priority 20. To see the final list, register later than 20.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$dataVars` | `array` | The render payload, including `title`, `og_title`, `description`, `featured_image`, `css_files`, `js_files`, `header_js_files`, `js_vars`, `route_group`, `current_route` and `theme_color`. |

**Return:** `array`: the payload. `portal_page.php` reads several keys without checking them, so merge into the array; do not replace it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1126` | `$dataVars` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_data_vars', function ($dataVars) {
    // Change $dataVars here...
    return $dataVars;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](#fluent-community-portal-vars) · [`fluent_community/before_portal_rendered`](/hooks/actions/rendering#fluent-community-before-portal-rendered)

<a id="fluent-community-portal-notices"></a>

## `fluent_community/portal_notices`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the list of notice blocks shown above the main community feed.

It is part of the `portal_vars` payload and is empty by default. The Vue app renders each entry with `v-html`, at the top of the all-feeds route only. Space, course and profile pages do not show them. So each entry must be a complete, trusted HTML fragment. Escape any user-supplied content before it reaches the filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$notices` | `array` | HTML fragments to render, one per notice. Empty by default. |

**Return:** `array`: a flat list of HTML strings.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:496` | `[]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_notices', function ($notices) {
    // Change $notices here...
    return $notices;
}, 10, 1);
```

**Related:** [`fluent_community/portal_vars`](#fluent-community-portal-vars)

<a id="fluent-community-portal-page-headless"></a>

## `fluent_community/portal_page_headless`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the portal page renders without the WordPress theme head and footer.

Core returns `false`, but `Modules\FeaturesHandler` adds `__return_true` at once. So headless is the effective default on every install. When it is true, `portal_page.php` skips `wp_head()` and `wp_footer()` and prints its own meta tags. The assets are then printed by hand from `fluent_community/rendering_headless_portal`. Return `false` to use classic rendering. Then WordPress enqueueing applies, and theme and plugin head output reaches the portal. The name has nothing to do with `app/Views/headless_page.php`, which is the auth page template.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isHeadless` | `bool` | Whether to skip the WordPress head and footer. `false` in core, forced to `true` by `FeaturesHandler`. |

**Return:** `bool`: core checks it for truthiness. Returning `false` switches the portal to classic rendering.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:158` | `false` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_page_headless', function ($isHeadless) {
    // Change $isHeadless here...
    return $isHeadless;
}, 10, 1);
```

**Related:** [`fluent_community/rendering_headless_portal`](/hooks/actions/rendering#fluent-community-rendering-headless-portal) · [`fluent_community/portal_head_meta`](/hooks/actions/rendering#fluent-community-portal-head-meta)

<a id="fluent-community-portal-page-meta"></a>

## `fluent_community/portal_page_meta`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the resolved head meta of a portal page: `canonical_url`, `title`, `description` and `json_ld`.

Use it when your code knows something the handler does not. For example, a pre-renderer that paints `?page=N` of a space listing can point the canonical URL at that page instead of page one. The third argument holds the resolved `route` and `model`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:979` | `$data` (mixed)<br>`$this->currentPath` (mixed)<br>`$this->preRenderContext` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_page_meta', function ($data, $currentPath, $preRenderContext) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 3);
```

**Related:** [`fluent_community/portal_content_pre_render`](/hooks/actions/rendering#fluent-community-portal-content-pre-render)

<a id="fluent-community-portal-route-type"></a>

## `fluent_community/portal_route_type`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether portal routes are path-based or hash-based.

The default is `WebHistory`, the HTML5 history mode. The only other value the code understands is `hash`. With `hash`, `Helper::baseUrl()` builds `#/path` URLs and the Vue router switches to hash mode. The value reaches the SPA as `portal_vars.routing_system`. Nothing in the shipped free or Pro code returns `hash`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$type` | `string` | `WebHistory` by default; `hash` for hash routing. |

**Return:** `string`: `WebHistory` or `hash`. `Helper::baseUrl()` treats any other value as `WebHistory`, but the router receives it unchanged.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:148` | `'WebHistory'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_route_type', function ($type) {
    // Change $type here...
    return $type;
}, 10, 1);
```

**Related:** [`fluent_community/base_url`](#fluent-community-base-url) · [`fluent_community/app_route_paths`](#fluent-community-app-route-paths)

<a id="fluent-community-portal-settings-menu-items"></a>

## `fluent_community/portal_settings_menu_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the sections listed in the portal's admin settings navigation.

The default list is empty for anyone who is not a site administrator. So a callback that always appends shows its entry to moderators and course admins too. Check `Helper::isSiteAdmin()` yourself. Entries are keyed by slug and have `label`, `route` and an `icon_svg` string. The SPA renders `icon_svg` as raw markup. The result reaches the admin SPA as `portalSettingsMenus`. The route must also exist in the Vue router, or the entry leads nowhere. Core's migration and MCP modules and Pro's webhooks module add their sections this way.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$menuItems` | `array` | Settings sections keyed by slug, each with `label`, `route` and `icon_svg`. Empty for non-administrators. |

**Return:** `array`: the sections map, in order.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalSettingsHandler.php:70` | `$this->getPortalSettingsMenuItems()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_settings_menu_items', function ($menuItems) {
    // Change $menuItems here...
    return $menuItems;
}, 10, 1);
```

**Related:** [`fluent_community/portal_data_vars`](#fluent-community-portal-data-vars)

<a id="fluent-community-portal-supported-query-params"></a>

## `fluent_community/portal_supported_query_params`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters which query parameters make a root-level request count as a portal request.

It applies to one narrow case: a portal mounted at the site root, with an empty request path and a query string. If no parameter matches, the request goes on to the normal WordPress home page. This stops the portal from taking over every query-string URL on the site. Parameters that start with `fcom_`, and the portal action key, always match, whatever this list holds. The defaults are `customizer_panel`, `create_space` and `status`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$supportedParams` | `array` | Query parameter names that identify a portal request. Core casts the value to an array before use. |

**Return:** `array`: a flat list of parameter names, compared with a strict `in_array()`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:2958` | `[ 'customizer_panel', 'create_space', 'status', ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_supported_query_params', function ($supportedParams) {
    // Change $supportedParams here...
    return $supportedParams;
}, 10, 1);
```

**Related:** [`fluent_community/app_route_paths`](#fluent-community-app-route-paths)

<a id="fluent-community-portal-vars"></a>

## `fluent_community/portal_vars`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the complete configuration payload passed to the portal Vue application.

This is the main extension point for the front end. Everything the SPA knows passes through here: the current user, enabled features, permissions, URLs and translated strings. Core modules and Pro both use it to add their own keys. Several narrower filters run while core builds this array. So they run before any callback attached here, and you can override them from it. Core adds two sets of keys after the filter: `welcome_banner`, and `auth_url` and `allow_signup` for logged-out visitors. You cannot filter those here. The result is printed into the page, so do not add secrets.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$portalVars` | `array` | The portal configuration payload, including `auth`, `permissions`, `features`, `urls`, `i18n` and `rest`. |

**Return:** `array`: the payload. Merge into it; do not replace it. Removing keys that the SPA expects breaks the portal.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:495` | `array (55 keys: portal_notices, i18n, auth, …)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_vars', function ($portalVars) {
    // Change $portalVars here...
    return $portalVars;
}, 10, 1);
```

**Related:** [`fluent_community/portal_notices`](#fluent-community-portal-notices) · [`fluent_community/date_time_i18n`](#fluent-community-date-time-i18n) · [`fluent_community/max_media_per_post`](/hooks/filters/feeds#fluent-community-max-media-per-post)

<a id="fluent-community-pro-upgrade-base-url"></a>

## `fluent_community/pro_upgrade_base_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters where every "Upgrade to Pro" link in the portal points.

Only the base URL passes through the filter. Core then appends the UTM parameters with `add_query_arg()`. So your own query string stays, but core always adds the plugin's `utm_*` values on top. Use it to point the links at a reseller or an internal page. Core drops blank parameters before it builds the URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$baseUrl` | `string` | The upgrade page URL, `https://fluentcommunity.co/pricing/` by default. |

**Return:** `string`: an absolute URL. Core appends UTM parameters to whatever you return.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:576` | `'https://fluentcommunity.co/pricing/'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pro_upgrade_base_url', function ($baseUrl) {
    // Change $baseUrl here...
    return $baseUrl;
}, 10, 1);
```

<a id="fluent-community-render-default-touch-icon"></a>

## `fluent_community/render_default_touch_icon`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the portal prints an `apple-touch-icon` link to the WordPress site icon.

Two conditions must hold before core reaches it. The portal must use headless rendering, where `wp_head()` is skipped, and the site must have a site icon. Pro's PWA module returns `false`, so its own manifest icons win. That is the usual reason to filter it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$render` | `bool` | Whether to print the touch icon link. `true` by default. |

**Return:** `bool`: core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal_page.php:30` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/render_default_touch_icon', function ($render) {
    // Change $render here...
    return $render;
}, 10, 1);
```

**Related:** [`fluent_community/portal_head_meta`](/hooks/actions/rendering#fluent-community-portal-head-meta)

<a id="fluent-community-rendering-feed-model"></a>

## `fluent_community/rendering_feed_model`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters a post model after core prepares it for output and before it is serialised.

It is the last step of `FeedsHelper` post formatting. It runs after core attaches the comment-like state, reaction and bookmark state, survey vote state, document download URLs and SEO title. It fires for every post in every list and for single posts, so keep the callback fast. `$config` describes what the caller asked for, including the viewer's interaction map. Read it; do not query again.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$feed` | `\FluentCommunity\App\Models\Feed` | The prepared post model. |
| 2 | `$config` | `array` | Formatting context, including `interactions` for the current viewer. |

**Return:** `\FluentCommunity\App\Models\Feed`: the model. Return the model itself, not an array, because callers use it as an object.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/FeedsHelper.php:1524` | `$feed` (Feed)<br>`$config` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/rendering_feed_model', function ($feed, $config) {
    // Change $feed here, using the other arguments if needed...
    return $feed;
}, 10, 2);
```

<a id="fluent-community-seo-comment-limit"></a>

## `fluent_community/seo/comment_limit`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters how many comments a post page loads for crawlers, which caps both its JSON-LD and its pre-rendered body.

The default is 100, and core clamps it to zero or more. Core queries the thread once per request, oldest first. That one limited set feeds both the schema.org graph in the page head and the server-rendered comment list. So this value is the upper bound for each. `fluent_community/seo/pre_render_comment_limit` can cut the rendered list further. It has no effect on the comments that the portal SPA or the REST API return; the SPA fetches the full thread itself. It replaces `fluent_community/seo/ld_comment_limit`, which limited only the JSON-LD. Replies nest under their parent within the limited set. So a low limit can leave replies without their parent.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limit` | `int` | Maximum comments to load, 100 by default. |

**Return:** The comment limit as an integer.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/FeedComments.php:37` | `100` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/comment_limit', function ($limit) {
    // Change $limit here...
    return $limit;
}, 10, 1);
```

**Related:** [`fluent_community/seo/pre_render_comment_limit`](#fluent-community-seo-pre-render-comment-limit)

<a id="fluent-community-seo-pre-render-comment-limit"></a>

## `fluent_community/seo/pre_render_comment_limit`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters how many top-level comments the server-rendered post page prints for crawlers and first paint.

The default is 50, and core casts it to an integer. It cuts top-level comments only, after the thread is loaded. Each kept comment still has all of its loaded replies, so the rendered count can be higher than the limit. It works inside the set that `fluent_community/seo/comment_limit` already limits. So raising it past that limit has no effect. The JSON-LD in the page head does not change.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$limit` | `int` | Maximum top-level comments to render, 50 by default. |

**Return:** The top-level comment limit as an integer.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/AbstractPortalPreRenderer.php:428` | `50` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/pre_render_comment_limit', function ($limit) {
    // Change $limit here...
    return $limit;
}, 10, 1);
```

**Related:** [`fluent_community/seo/comment_limit`](#fluent-community-seo-comment-limit)

<a id="fluent-community-seo-pre-render-feed-count"></a>

## `fluent_community/seo/pre_render_feed_count`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SpacePreRenderer.php:157` | `10` (int)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/pre_render_feed_count', function ($param1, $space) {
    // Change $param1 here, using the other arguments if needed...
    return $param1;
}, 10, 2);
```

<a id="fluent-community-seo-pre-render-max-page"></a>

## `fluent_community/seo/pre_render_max_page`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SpacePreRenderer.php:150` | `100` (int) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/seo/pre_render_max_page', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-sidebar-menu-groups-config"></a>

## `fluent_community/sidebar_menu_groups_config`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the complete data set that the portal sidebar renders from.

`Utility::getPortalSidebarData()` applies it. That function feeds both the server-rendered sidebar and the `menu_links_groups` payload of the app-vars endpoint. So a change here shows up in both. Several narrower filters have already run at this point, among them `fluent_community/main_menu_items` and `fluent_community/settings_menu`. You can override their results from here. The second argument is the resolved user model, or `null` for guests.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$config` | `array` | Sidebar data: `primaryItems`, `spaceGroups`, `settingsItems`, `topInlineLinks`, `bottomLinkGroups`, `is_admin`, `has_color_scheme`, `context`. |
| 2 | `$userModel` | `\FluentCommunity\App\Models\User` | The current user, or `null` for a guest. |

**Return:** `array`: the sidebar data. The template reads every key, so merge into the array; do not replace it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1904` | `array (8 keys: primaryItems, spaceGroups, settingsItems, …)` (array)<br>`$userModel` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/sidebar_menu_groups_config', function ($config, $userModel) {
    // Change $config here, using the other arguments if needed...
    return $config;
}, 10, 2);
```

**Related:** [`fluent_community/will_render_default_sidebar_items`](#fluent-community-will-render-default-sidebar-items) · [`fluent_community/main_menu_items`](/hooks/filters/spaces#fluent-community-main-menu-items)

<a id="fluent-community-sidebar-menu-html-api-response"></a>

## `fluent_community/sidebar_menu_html_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the response of the endpoint that renders the sidebar HTML again for the SPA.

Core builds the `sidebar_html` string by firing `fluent_community/portal_sidebar` with the `ajax` context into an output buffer. That is why the sidebar wrapper hooks do not run on this path. `auth_spaces` holds the viewer's spaces keyed by slug; for a moderator it holds every space. Each space already has `permissions`, `membership`, the rendered description and topics. For guests it is an empty object.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `sidebar_html` and `auth_spaces`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body. The SPA replaces the sidebar with `sidebar_html` as is.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/OptionController.php:80` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/sidebar_menu_html_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/portal_sidebar`](/hooks/actions/rendering#fluent-community-portal-sidebar) · [`fluent_community/app_vars_api_response`](#fluent-community-app-vars-api-response)

<a id="fluent-community-skip-no-conflict"></a>

## `fluent_community/skip_no_conflict`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the lesson editor skips its stylesheet no-conflict pass.

Return `true`, and core dequeues no stylesheet on the editor page. Use it when the editor really needs a theme or plugin stylesheet. The second argument is always the string `styles`; this hook does not cover scripts. To leave scripts alone too, return `true` from `fluent_com_editor/skip_no_conflict`. That stops the whole sweep before core registers either pass.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isSkip` | `bool` | Whether to skip the dequeue pass. `false` by default. |
| 2 | `$context` | `string` | Always `styles` at the only call site. |

**Return:** `bool`: core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:703` | `false` (bool)<br>`'styles'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/skip_no_conflict', function ($isSkip, $context) {
    // Change $isSkip here, using the other arguments if needed...
    return $isSkip;
}, 10, 2);
```

**Related:** [`fluent_community/asset_listed_slugs`](#fluent-community-asset-listed-slugs)

<a id="fluent-community-space-header-links"></a>

## `fluent_community/space_header_links`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the tabs that exist in the top menu of a space.

`SpaceMenuService::getRuntimeItems()` applies it. `BaseSpace::formatSpaceData()` calls that method, so the filter runs once per space in every payload that formats spaces, the app-vars bootstrap included. The space menu manager calls it too. The defaults are Posts, and Members when the viewer may see members. Pro adds the media gallery at priority 0, the document library at priority 1 and space pages at priority 5. Core then merges the result with the space's stored menu (`settings.primary_menu`). The filter decides which tabs exist and where they route. The stored menu decides order, label, icon, enabled state and visibility. A tab not in the stored menu goes at the end. Core keeps only the first entry for each slug. Each entry has a `title` and a `route` array that names a Vue route. A tab that points at an unregistered route fails to navigate, with no error.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$headerLinks` | `array` | Ordered list of tabs, each with `title` and a `route` array. |
| 2 | `$space` | `\FluentCommunity\App\Models\BaseSpace` | The space being formatted; its permissions are already resolved. |

**Return:** `array`: the list of tabs.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/SpaceMenuService.php:119` | `$items` (mixed)<br>`$space` (Space) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/space_header_links', function ($headerLinks, $space) {
    // Change $headerLinks here, using the other arguments if needed...
    return $headerLinks;
}, 10, 2);
```

<a id="fluent-community-template-slug"></a>

## `fluent_community/template_slug`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the page template slug that decides whether a WordPress page renders the community frame.

`TemplateLoader::maybeIncludeTemplate()` applies it to the value from `get_page_template_slug()`. Core then compares the result with `fluent-community-frame.php` and `fluent-community-frame-full.php`. Return one of those two names to put any page in the frame. Any other value goes to the theme. Block themes never reach this filter; they use a separate branch keyed on `wp-custom-template-community-template`. The filter also runs only when a global `$post` is set.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$templateSlug` | `string` | The page's assigned template slug, often empty. |

**Return:** `string`: a template file name. Only the two frame templates have any effect.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Theming/TemplateLoader.php:75` | `$template_slug` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/template_slug', function ($templateSlug) {
    // Change $templateSlug here...
    return $templateSlug;
}, 10, 1);
```

**Related:** [`fluent_community/is_supported_theme`](#fluent-community-is-supported-theme) · [`fluent_community/theme_content`](/hooks/actions/rendering#fluent-community-theme-content)

<a id="fluent-community-use-editor-block"></a>

## `fluent_community/use_editor_block`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether core registers the Gutenberg community block module.

Core reads it once while it boots its modules. So filter it from a plugin or a must-use plugin, not from a theme. Return `false`, and core skips `Modules\Gutenberg\EditorBlock`. The community block then disappears from the block inserter, and the block-based portal embed stops working. It does not affect the lesson block editor, which core sets up separately.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$useEditorBlock` | `bool` | Whether to register the Gutenberg block module. `true` by default. |

**Return:** `bool`: core checks it for truthiness at boot time.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/FeaturesHandler.php:139` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/use_editor_block', function ($useEditorBlock) {
    // Change $useEditorBlock here...
    return $useEditorBlock;
}, 10, 1);
```

**Related:** [`fluent_community/block_editor_settings`](#fluent-community-block-editor-settings)

<a id="fluent-community-will-render-default-sidebar-items"></a>

## `fluent_community/will_render_default_sidebar_items`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the sidebar renders its built-in navigation at all.

Return `false`, and core prints `#fcom_sidebar_wrap` empty. It skips the home links, space groups, custom link groups and the "# Manage" block. The wrapper and the hooks around it still run. So you get a clean container to fill from `fluent_community/before_sidebar_wrap` or `fluent_community/after_sidebar_wrap`. Core turns it off on the portal settings routes.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$willRender` | `bool` | Whether to draw the default sidebar contents. `true` by default. |

**Return:** `bool`: the template checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/main_sidebar.php:35` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/will_render_default_sidebar_items', function ($willRender) {
    // Change $willRender here...
    return $willRender;
}, 10, 1);
```

**Related:** [`fluent_community/sidebar_menu_groups_config`](#fluent-community-sidebar-menu-groups-config) · [`fluent_community/before_sidebar_wrap`](/hooks/actions/rendering#fluent-community-before-sidebar-wrap)

<a id="fluent-communuty-add-sitemap-provider"></a>

## `fluent_communuty/add_sitemap_provider`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters whether FluentCommunity Pro registers its WordPress sitemap provider.

::: warning Deprecated
This hook is fired through `apply_filters_deprecated()` as of 2.8.1. Use `fluent_community/add_sitemap_provider` instead.
:::

Pro applies this name with `apply_filters_deprecated()`. It has been deprecated since 2.8.1 in favour of `fluent_community/add_sitemap_provider`. A callback on it still works, but WordPress reports a deprecation notice. Its result becomes the default value of the new filter. Return false to stop `wp_register_sitemap_provider()` from running. That removes the community entries from the core WordPress sitemap, which helps when an SEO plugin already lists them. It runs on `init`, so attach your callback before that. The prefix is misspelled `fluent_communuty` in the source, so this page uses that name.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$shouldRegister` | `bool` | True by default. |

**Return:** Boolean: false to skip registering the sitemap provider.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/SeoSiteMap/SeoSiteMapHandler.php:23` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_communuty/add_sitemap_provider', function ($shouldRegister) {
    // Change $shouldRegister here...
    return $shouldRegister;
}, 10, 1);
```

<a id="fluent-communuty-block-templates-post-types"></a>

## `fluent_communuty/block_templates_post_types`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Lists the WordPress post types that can use the FluentCommunity block template.

The template `fluent-community//frame-template` renders WordPress content inside the portal frame. Core offers it for `page` and `post`, and this filter adds or removes a post type. The filter runs only on a block theme, and only where WordPress provides `register_block_template()`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:94` | `[ 'page', 'post' ]` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_communuty/block_templates_post_types', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

