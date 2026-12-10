---
title: "Settings Filters"
description: "Settings filter hooks for FluentCommunity."
---

# Settings Filters

23 unique filter hooks currently map to this category, across 23 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/{scope}_color`](#fluent-community-scope-color) | Core | 1 | `fluent-community/app/Functions/Utility.php:1796` |
| [`fluent_community/color_config_api_response`](#fluent-community-color-config-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:618` |
| [`fluent_community/color_schmea_config`](#fluent-community-color-schmea-config) | Core | 1 | `fluent-community/app/Functions/Utility.php:1740` |
| [`fluent_community/crm_tagging_config_api_response`](#fluent-community-crm-tagging-config-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:733` |
| [`fluent_community/customization_settings`](#fluent-community-customization-settings) | Core | 1 | `fluent-community/app/Functions/Utility.php:316` |
| [`fluent_community/customization_settings_api_response`](#fluent-community-customization-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:488` |
| [`fluent_community/features_api_response`](#fluent-community-features-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:37` |
| [`fluent_community/general_settings_api_response`](#fluent-community-general-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:44` |
| [`fluent_community/has_color_scheme`](#fluent-community-has-color-scheme) | Core | 1 | `fluent-community/app/Services/Helper.php:169` |
| [`fluent_community/onboarding_settings_api_response`](#fluent-community-onboarding-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:728` |
| [`fluent_community/portal_slug`](#fluent-community-portal-slug) | Core | 1 | `fluent-community/app/Services/Helper.php:119` |
| [`fluent_community/privacy_settings_api_response`](#fluent-community-privacy-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/SettingController.php:595` |
| [`fluent_community/push_settings_api_response`](#fluent-community-push-settings-api-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:479` |
| [`fluent_community/pwa/background_color`](#fluent-community-pwa-background-color) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:322` |
| [`fluent_community/pwa/description`](#fluent-community-pwa-description) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:118` |
| [`fluent_community/pwa/icon_purpose`](#fluent-community-pwa-icon-purpose) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:155` |
| [`fluent_community/pwa/install_button_icon`](#fluent-community-pwa-install-button-icon) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:268` |
| [`fluent_community/pwa/install_button_text`](#fluent-community-pwa-install-button-text) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:245` |
| [`fluent_community/pwa/manifest_scope`](#fluent-community-pwa-manifest-scope) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:358` |
| [`fluent_community/pwa/orientation`](#fluent-community-pwa-orientation) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:136` |
| [`fluent_community/pwa/theme_color`](#fluent-community-pwa-theme-color) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:296` |
| [`fluent_community/storage_settings_response`](#fluent-community-storage-settings-response) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:518` |
| [`fluent_community/suggested_colors`](#fluent-community-suggested-colors) | Core | 1 | `fluent-community/app/Functions/Utility.php:1850` |

<a id="fluent-community-scope-color"></a>

## `fluent_community/{scope}_color`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Dynamic filter for one resolved colour from the active colour scheme.

The shipped code uses two scopes. `theme` resolves the primary button colour. It becomes the `<meta name="theme-color">` value and the accent and link colour of the emails. `theme_button_text` is the primary button text colour, which the emails use for button text. `Utility::getThemeColor()` treats any other scope as a direct key into the light skin's body selectors. Core stores the value in a static variable per scope. So the filter runs at most once per scope per request, and later callbacks may never run. Core reads only the light scheme; this hook has no dark variant.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$color` | `string` | The resolved colour, or the scope's default if the skin does not define it. |

**Return:** `string`: a CSS colour value. Core escapes it as an attribute where it prints it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1796` | `$color` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/{scope}_color', function ($color) {
    // Change $color here...
    return $color;
}, 10, 1);
```

**Related:** [`fluent_community/color_schmea_config`](#fluent-community-color-schmea-config) · [`fluent_community/suggested_colors`](#fluent-community-suggested-colors)

<a id="fluent-community-color-config-api-response"></a>

## `fluent_community/color_config_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload that the colour customiser loads its state from.

`config` is `fluent_community/color_schmea_config` resolved with the `edit` context. `schemas` is the full set of built-in light and dark skins, with every selector and property, plus the custom skin. The customiser renders its controls from it. Adding a skin here makes it selectable, but it does not make it generate CSS. The CSS comes from `Utility::getColorSchemas()`; this payload only exposes it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `config` and `schemas`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:618` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/color_config_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/color_schmea_config`](#fluent-community-color-schmea-config) · [`fluent_community/suggested_colors`](#fluent-community-suggested-colors)

<a id="fluent-community-color-schmea-config"></a>

## `fluent_community/color_schmea_config`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the stored colour scheme selection and per-selector overrides.

The hook name has a typo, "schmea", and you must use it exactly. Core supplies only the empty default. Pro merges the saved `portal_color_config` option over it. So on a free install the portal always renders the default light and dark skins. If a `cached_css` key is present, core uses it and skips CSS generation. If `cached_css` is present and `version` does not match the plugin version, core fires `fluent_community/recache_color_schema` and still returns the old CSS for this request. `$context` is `view` on the main render paths. `Utility::getColorSchemas()` passes `edit` to build the custom skin, and the customiser endpoint passes `edit` too. CSS generation calls `getColorSchemas()`, so a render without `cached_css` also runs the filter with `edit`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$config` | `array` | `light_schema`, `dark_schema`, `light_config`, `dark_config`, `version`, and optionally `cached_css`. |
| 2 | `$context` | `string` | `view` or `edit`. See the note above for which path passes which. |

**Return:** `array`: the colour configuration. A returned `cached_css` string skips generation.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1740` | `array (5 keys: light_schema, dark_schema, light_config, …)` (array)<br>`$context` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/color_schmea_config', function ($config, $context) {
    // Change $config here, using the other arguments if needed...
    return $config;
}, 10, 2);
```

**Related:** [`fluent_community/recache_color_schema`](/hooks/actions/settings#fluent-community-recache-color-schema) · [`fluent_community/color_config_api_response`](#fluent-community-color-config-api-response)

<a id="fluent-community-crm-tagging-config-api-response"></a>

## `fluent_community/crm_tagging_config_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the FluentCRM tagging settings screen.

`crm_tags` is an empty array when FluentCRM is not installed, and `has_fluentcrm` tells the form which case applies. When `settings.tagging_maps` and `settings.linked_maps` have no entries, core casts them to empty objects. They then serialise as `{}`, not `[]`, and the Vue form can assign into them. Keep that if you rebuild them.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `settings`, `spaceGroups`, `crm_tags`, `has_fluentcrm`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:733` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/crm_tagging_config_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-customization-settings"></a>

## `fluent_community/customization_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the portal customisation settings: layout, header, sidebar and post-composer preferences.

Core applies it after it merges the stored values over the defaults. The free-edition lockdown runs after the filter. On a site without Pro, core then overwrites `show_powered_by`, `affiliate_id`, `rich_post_layout`, `member_list_layout` and `enable_sidebar_toggle`. So filtering those five keys has no effect there. Core keeps the result in a static variable for the rest of the request. So the filter runs once, and a callback registered too late may never run.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | Customisation values such as `dark_mode`, `default_theme_mode`, `fixed_page_header`, `fixed_sidebar`, `default_feed_layout`, `max_media_per_post`, `post_title_pref`. |

**Return:** `array`: the settings map. Core reads single keys with `Arr::get()`, so a missing key reads as null.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:316` | `$settings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/customization_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/customization_settings_api_response`](#fluent-community-customization-settings-api-response) · [`fluent_community/has_color_scheme`](#fluent-community-has-color-scheme)

<a id="fluent-community-customization-settings-api-response"></a>

## `fluent_community/customization_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the customisation settings returned to the admin settings screen.

It shows what `fluent_community/customization_settings` produced, including the free-edition overrides. So the administrator sees the values the portal actually uses. Filtering it changes the settings form, not the behaviour. The save endpoint sanitises the submitted values and keeps only known keys either way.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | A single `settings` key. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:488` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/customization_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/customization_settings`](#fluent-community-customization-settings)

<a id="fluent-community-features-api-response"></a>

## `fluent_community/features_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the feature-flag screen.

Before the filter runs, core replaces the Giphy API key with the placeholder `FCOM_ENCRYPTED_DATA_KEY`. So the real key never reaches the client; do not put it back. `addOns` describes the modules that can be turned on, and several of them need Pro. Turning a flag off here changes only the form. The modules themselves read `Utility::getFeaturesConfig()` at boot.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `features` (the flag map, with the Giphy key masked) and `addOns`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:37` | `$data` (mixed)<br>`$this->request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/features_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-general-settings-api-response"></a>

## `fluent_community/general_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the general settings screen.

Core reads the settings from the database again, not from the cache. `user_roles` lists every WordPress role except `administrator`. Core removes it on purpose: administrators always have access, so you cannot select them as a restricted role. `users_can_register` is the WordPress option, not the plugin's own registration setting.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | `settings`, `user_roles`, `users_can_register`, `user_registration_enable_url`, `site_icon` and `can_manage_site_icon`. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:44` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/general_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/auth/registration_enabled`](/hooks/filters/auth#fluent-community-auth-registration-enabled)

<a id="fluent-community-has-color-scheme"></a>

## `fluent_community/has_color_scheme`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the light and dark colour scheme is active for the current render.

The base value is the `dark_mode` customisation setting. It controls three things: the pre-paint theme script in `<head>`, the dark-mode toggle in the header, and the `has_color_scheme` flag passed to the sidebar and the front-end scripts. Core returns `false` through `__return_false` for the whole auth page, so the login screen never shows a toggle.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$hasColorScheme` | `bool` | Whether the colour scheme is on, from the `dark_mode` customisation setting. |

**Return:** `bool`: core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:169` | `$status` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/has_color_scheme', function ($hasColorScheme) {
    // Change $hasColorScheme here...
    return $hasColorScheme;
}, 10, 1);
```

**Related:** [`fluent_community/default_theme_mode`](/hooks/filters/rendering#fluent-community-default-theme-mode) · [`fluent_community/color_schmea_config`](#fluent-community-color-schmea-config)

<a id="fluent-community-onboarding-settings-api-response"></a>

## `fluent_community/onboarding_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the first-run onboarding wizard.

Core builds it from the general settings plus a check for the other Fluent plugins: `has_fluentcrm`, `has_fluentsmtp` and `has_fluentcart`. The matching `install_*` keys default to `yes`, so the wizard offers to install them. It also holds the current administrator's name and email address for the newsletter opt-in. `subscribe_to_newsletter` defaults to `yes`, so both are sent unless the administrator opts out. Filter them out if you do not want that.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | A single `settings` key that holds the wizard state. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:728` | `$data` (mixed)<br>`$this->request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/onboarding_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-portal-slug"></a>

## `fluent_community/portal_slug`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the URL segment that the community portal is served from.

It runs after core applies the stored setting and the `FLUENT_COMMUNITY_PORTAL_SLUG` constant. So a callback overrides even the constant. An empty string puts the portal at the site root. The slug feeds both the rewrite rules and every generated portal URL. If you change it at runtime without flushing rewrites, links stop resolving.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$slug` | `string` | The portal slug, `portal` by default. |

**Return:** `string`: the slug, without leading or trailing slashes. An empty string serves the portal from the site root.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:119` | `$slug` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/portal_slug', function ($slug) {
    // Change $slug here...
    return $slug;
}, 10, 1);
```

<a id="fluent-community-privacy-settings-api-response"></a>

## `fluent_community/privacy_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the privacy settings screen.

It holds the privacy settings. Among them are the visibility values that the `fluent_community/can_view_*` filters receive at runtime: profile page visibility, members page status and leaderboard member visibility. It also holds the self-deactivation switch. Changing values here changes the form, not the checks. To change behaviour, filter the single capability hooks.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | A single `settings` key. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/SettingController.php:595` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/privacy_settings_api_response', function ($data, $requestData) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

**Related:** [`fluent_community/can_view_members_page`](/hooks/filters/permissions#fluent-community-can-view-members-page) · [`fluent_community/can_view_user_profile`](/hooks/filters/permissions#fluent-community-can-view-user-profile)

<a id="fluent-community-push-settings-api-response"></a>

## `fluent_community/push_settings_api_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:479` | `$data` (mixed)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/push_settings_api_response', function ($data, $all) {
    // Change $data here, using the other arguments if needed...
    return $data;
}, 10, 2);
```

<a id="fluent-community-pwa-background-color"></a>

## `fluent_community/pwa/background_color`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the PWA splash screen background color for one color mode.

A background color that an admin sets in the PWA settings wins over the portal body color of each mode. The manifest holds one static value, so an explicit choice applies to every mode. Without one, Pro uses the mode's portal body color, with a fallback of #ffffff (light) or #2B2E33 (dark).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$color` | `string` | Hex color for this mode. |
| 2 | `$mode` | `string` | Either "light" or "dark". |

**Return:** A hex color string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:322` | `$color` (mixed)<br>`$mode` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/background_color', function ($color, $mode) {
    // Change $color here, using the other arguments if needed...
    return $color;
}, 10, 2);
```

**Related:** [`fluent_community/pwa/theme_color`](#fluent-community-pwa-theme-color)

<a id="fluent-community-pwa-description"></a>

## `fluent_community/pwa/description`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the description field of the PWA web app manifest.

The default is the site tagline from get_bloginfo('description'). Pro casts the result to a string.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$description` | `string` | Manifest description, the site tagline by default. |

**Return:** The manifest description string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:118` | `$description` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/description', function ($description) {
    // Change $description here...
    return $description;
}, 10, 1);
```

**Related:** [`fluent_community/pwa/orientation`](#fluent-community-pwa-orientation) · [`fluent_community/pwa/theme_color`](#fluent-community-pwa-theme-color)

<a id="fluent-community-pwa-icon-purpose"></a>

## `fluent_community/pwa/icon_purpose`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:155` | `'any'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/icon_purpose', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-pwa-install-button-icon"></a>

## `fluent_community/pwa/install_button_icon`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the inline SVG glyph on the portal install entry.

Pro returns the shipped default unchanged. It treats anything a callback returns as untrusted and passes it through CustomSanitizer::sanitizeSvg(). That sanitizer's allowlist drops stroke-linecap, stroke-linejoin and aria-hidden, so a replacement glyph should not rely on them. The sanitizer returns the markup unchanged for users with the `unfiltered_html` capability. So admins and members can see different icons. Use stroke="currentColor" so the icon follows the portal color mode.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$icon` | `string` | Inline SVG markup for the install glyph. |

**Return:** Inline SVG markup. Pro sanitizes it unless it is byte-identical to the default.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:268` | `$default` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/install_button_icon', function ($icon) {
    // Change $icon here...
    return $icon;
}, 10, 1);
```

**Related:** [`fluent_community/pwa/install_button_text`](#fluent-community-pwa-install-button-text)

<a id="fluent-community-pwa-install-button-text"></a>

## `fluent_community/pwa/install_button_text`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the label on the portal "Install App" entry.

It applies only to the install entry inside the portal, not to the manifest. Pro casts the result to a string.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$buttonText` | `string` | Button label, "Install App" by default. |

**Return:** The button label string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:245` | `__('Install App', 'fluent-community-pro')` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/install_button_text', function ($buttonText) {
    // Change $buttonText here...
    return $buttonText;
}, 10, 1);
```

**Related:** [`fluent_community/pwa/install_button_icon`](#fluent-community-pwa-install-button-icon)

<a id="fluent-community-pwa-manifest-scope"></a>

## `fluent_community/pwa/manifest_scope`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:358` | `home_url('/')` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/manifest_scope', function ($param1) {
    // Change $param1 here...
    return $param1;
}, 10, 1);
```

<a id="fluent-community-pwa-orientation"></a>

## `fluent_community/pwa/orientation`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the screen orientation lock declared in the PWA manifest.

The default is `portrait`, because the portal is a feed-first phone layout. Fullscreen video releases the lock on its own, so lesson playback still works. Sites that need rotation can return `any`. Pro checks the value against the manifest spec list: `any`, `natural`, `portrait`, `landscape`, `portrait-primary`, `portrait-secondary`, `landscape-primary`, `landscape-secondary`. Any other value falls back to `portrait`, with no warning.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$orientation` | `string` | Orientation lock, `portrait` by default. |

**Return:** One of the eight allowed manifest orientation values. Pro replaces any other string with `portrait`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:136` | `'portrait'` (string) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/orientation', function ($orientation) {
    // Change $orientation here...
    return $orientation;
}, 10, 1);
```

**Related:** [`fluent_community/pwa/description`](#fluent-community-pwa-description)

<a id="fluent-community-pwa-theme-color"></a>

## `fluent_community/pwa/theme_color`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the PWA theme color (the title bar and browser chrome) for one color mode.

Pro calls it separately for each mode. The default follows the portal top-bar background of the active color schema, not the brand button color. So the installed app window blends into the portal header. When no schema color resolves, it falls back to #ffffff (light) or #2B2E33 (dark).

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$color` | `string` | Hex color for this mode. |
| 2 | `$mode` | `string` | Either "light" or "dark". |

**Return:** A hex color string.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Modules/Pwa/PwaHelper.php:296` | `$color` (mixed)<br>`$mode` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/pwa/theme_color', function ($color, $mode) {
    // Change $color here, using the other arguments if needed...
    return $color;
}, 10, 2);
```

**Related:** [`fluent_community/pwa/background_color`](#fluent-community-pwa-background-color)

<a id="fluent-community-storage-settings-response"></a>

## `fluent_community/storage_settings_response`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the payload of the media storage settings screen.

On a free install, core sets `config` to `['driver' => 'local']` without reading anything. The matching save endpoint refuses every request. So if you add driver options here, the form cannot be saved. With Pro active, the config comes from the cloud storage module. Pro also adds its `s3_locations` map through this same filter. Saving is also blocked when the `FLUENT_COMMUNITY_CLOUD_STORAGE` constant is defined and truthy.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$response` | `array` | `config`, plus `s3_locations` when Pro is active. |
| 2 | `$requestData` | `array` | The full request payload. |

**Return:** `array`: the response body.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:518` | `[ 'config' => $config, ]` (array)<br>`$request->all()` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/storage_settings_response', function ($response, $requestData) {
    // Change $response here, using the other arguments if needed...
    return $response;
}, 10, 2);
```

<a id="fluent-community-suggested-colors"></a>

## `fluent_community/suggested_colors`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the swatches offered in the portal colour customiser.

The defaults come from the active theme's `editor-color-palette` support. Core replaces a CSS variable with its six-digit hex fallback. It drops a variable that has no hex fallback. Other values pass through as is. When the theme declares no palette, core uses a fixed list of eleven colours. The list is only a convenience. The customiser still accepts any colour, so removing entries restricts nothing. It reaches the front end as `portal_vars.suggestedColors`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$colors` | `array` | A flat list of colour strings, normally six-digit hex. |

**Return:** `array`: a flat, non-associative list.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Functions/Utility.php:1850` | `$colors` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/suggested_colors', function ($colors) {
    // Change $colors here...
    return $colors;
}, 10, 1);
```

**Related:** [`fluent_community/color_config_api_response`](#fluent-community-color-config-api-response)

