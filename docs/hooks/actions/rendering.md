---
title: "Rendering Actions"
description: "Rendering action hooks for FluentCommunity."
---

# Rendering Actions

46 unique action hooks currently map to this category, across 74 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/after_header_logo`](#fluent-community-after-header-logo) | Core | 1 | `fluent-community/app/Views/portal/header.php:45` |
| [`fluent_community/after_header_menu`](#fluent-community-after-header-menu) | Core | 1 | `fluent-community/app/Views/portal/header.php:55` |
| [`fluent_community/after_header_right_menu_items`](#fluent-community-after-header-right-menu-items) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:395` |
| [`fluent_community/after_portal_sidebar`](#fluent-community-after-portal-sidebar) | Core | 1 | `fluent-community/app/Views/portal/main_sidebar.php:161` |
| [`fluent_community/after_registration_form`](#fluent-community-after-registration-form) | Core | 1 | `fluent-community/app/Views/auth/user_invitation.php:59` |
| [`fluent_community/after_sidebar_wrap`](#fluent-community-after-sidebar-wrap) | Core | 1 | `fluent-community/app/Views/portal/main_sidebar.php:159` |
| [`fluent_community/before_auth_form_header`](#fluent-community-before-auth-form-header) | Core | 3 | `fluent-community/app/Views/auth/login_form.php:10` |
| [`fluent_community/before_header_logo`](#fluent-community-before-header-logo) | Core | 1 | `fluent-community/app/Views/portal/header.php:34` |
| [`fluent_community/before_header_menu_items`](#fluent-community-before-header-menu-items) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:339` |
| [`fluent_community/before_header_right_menu_items`](#fluent-community-before-header-right-menu-items) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:271` |
| [`fluent_community/before_js_loaded`](#fluent-community-before-js-loaded) | Core <span class="edition-note">(also fired by Pro)</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:66` |
| [`fluent_community/before_portal_dom`](#fluent-community-before-portal-dom) | Core | 4 | `fluent-community/app/Views/portal_page.php:63` |
| [`fluent_community/before_portal_rendered`](#fluent-community-before-portal-rendered) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:996` |
| [`fluent_community/before_registration_form`](#fluent-community-before-registration-form) | Core | 1 | `fluent-community/app/Views/auth/user_invitation.php:23` |
| [`fluent_community/before_sidebar_wrap`](#fluent-community-before-sidebar-wrap) | Core | 1 | `fluent-community/app/Views/portal/main_sidebar.php:31` |
| [`fluent_community/block_editor_footer`](#fluent-community-block-editor-footer) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:592` |
| [`fluent_community/block_editor_head`](#fluent-community-block-editor-head) | Core | 1 | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:585` |
| [`fluent_community/enqueue_global_assets`](#fluent-community-enqueue-global-assets) | Core | 4 | `fluent-community/Modules/Auth/AuthModdule.php:254` |
| [`fluent_community/headless/before_js_loaded`](#fluent-community-headless-before-js-loaded) | Core | 1 | `fluent-community/app/Views/headless_page.php:110` |
| [`fluent_community/headless/content`](#fluent-community-headless-content) | Core | 2 | `fluent-community/app/Views/headless_page.php:94` |
| [`fluent_community/headless/footer`](#fluent-community-headless-footer) | Core | 1 | `fluent-community/app/Views/headless_page.php:118` |
| [`fluent_community/headless/head`](#fluent-community-headless-head) | Core | 1 | `fluent-community/app/Views/headless_page.php:66` |
| [`fluent_community/headless/head_early`](#fluent-community-headless-head-early) | Core | 1 | `fluent-community/app/Views/headless_page.php:61` |
| [`fluent_community/on_wp_init`](#fluent-community-on-wp-init) | Core | 1 | `fluent-community/boot/app.php:68` |
| [`fluent_community/portal_action_{action}`](#fluent-community-portal-action-action) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:870` |
| [`fluent_community/portal_action_auth`](#fluent-community-portal-action-auth) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:888` |
| [`fluent_community/portal_content_pre_render`](#fluent-community-portal-content-pre-render) | Core | 1 | `fluent-community/app/Views/portal/portal.php:21` |
| [`fluent_community/portal_footer`](#fluent-community-portal-footer) | Core <span class="edition-note">(also fired by Pro)</span> | 2 | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:67` |
| [`fluent_community/portal_head`](#fluent-community-portal-head) | Core | 1 | `fluent-community/app/Views/portal_page.php:59` |
| [`fluent_community/portal_head_meta`](#fluent-community-portal-head-meta) | Core | 1 | `fluent-community/app/Views/portal_page.php:36` |
| [`fluent_community/portal_header`](#fluent-community-portal-header) | Core <span class="edition-note">(also fired by Pro)</span> | 6 | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:49` |
| [`fluent_community/portal_html`](#fluent-community-portal-html) | Core | 1 | `fluent-community/app/Views/portal_page.php:65` |
| [`fluent_community/portal_loaded`](#fluent-community-portal-loaded) | Core | 1 | `fluent-community/boot/app.php:39` |
| [`fluent_community/portal_render_for_user`](#fluent-community-portal-render-for-user) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:967` |
| [`fluent_community/portal_sidebar`](#fluent-community-portal-sidebar) | Core <span class="edition-note">(also fired by Pro)</span> | 7 | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:56` |
| [`fluent_community/portal/not_logged_in`](#fluent-community-portal-not-logged-in) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:923` |
| [`fluent_community/portal/viewed`](#fluent-community-portal-viewed) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:929` |
| [`fluent_community/rendering_headless_portal`](#fluent-community-rendering-headless-portal) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:988` |
| [`fluent_community/rendering_path_ssr_{pathParts}`](#fluent-community-rendering-path-ssr-pathParts) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:900` |
| [`fluent_community/sidebar_link/after_delete`](#fluent-community-sidebar-link-after-delete) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:920` |
| [`fluent_community/sidebar_link/before_delete`](#fluent-community-sidebar-link-before-delete) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:916` |
| [`fluent_community/template_footer`](#fluent-community-template-footer) | Core | 3 | `fluent-community/Modules/Gutenberg/EditorBlock.php:186` |
| [`fluent_community/template_header`](#fluent-community-template-header) | Core | 3 | `fluent-community/Modules/Gutenberg/EditorBlock.php:134` |
| [`fluent_community/theme_body_atts`](#fluent-community-theme-body-atts) | Core | 2 | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:21` |
| [`fluent_community/theme_content`](#fluent-community-theme-content) | Core | 2 | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:38` |
| [`fluent_community/top_menu_right_items`](#fluent-community-top-menu-right-items) | Core | 1 | `fluent-community/app/Views/portal/header.php:58` |

<a id="fluent-community-after-header-logo"></a>

## `fluent_community/after_header_logo`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside the header's left group, right after the logo link.

It pairs with `fluent_community/before_header_logo`. Both run in the same `.top_menu_left` container and receive the same argument. Nothing in core or Pro listens, so you can use it for a badge or a second brand mark.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$auth` | `\FluentCommunity\App\Models\XProfile` | The current member's profile, or `null` for a guest. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/header.php:45` | `$auth` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_header_logo', function ($auth) {
    // Your code here, with $auth...
}, 10, 1);
```

**Related:** [`fluent_community/before_header_logo`](#fluent-community-before-header-logo)

<a id="fluent-community-after-header-menu"></a>

## `fluent_community/after_header_menu`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints in the centre group of the header, after the main navigation list.

The logo hooks receive the profile; this hook receives the render context. On admin routes, core prints the "Portal Settings" heading here. The same code empties the main menu through `fluent_community/header_vars`, so the heading replaces the menu. The template prints the `<nav>` only when there are menu items. With an empty menu, your output is the only content of the centre group.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/header.php:55` | `$context` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_header_menu', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/header_vars`](/hooks/filters/rendering#fluent-community-header-vars) · [`fluent_community/main_menu_items`](/hooks/filters/spaces#fluent-community-main-menu-items)

<a id="fluent-community-after-header-right-menu-items"></a>

## `fluent_community/after_header_right_menu_items`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints as the last item of the header's right-hand menu list, after the account menu or login button.

Print `<li>` elements. Core also uses this hook to check the render order. The sidebar footer calls `did_action()` on it to see if the header has already rendered. If it has not, the sidebar uses a different layout. So if you fire this hook yourself, the sidebar renders differently.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$auth` | `\FluentCommunity\App\Models\XProfile` | The current member's profile, or `null` for a guest. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:395` | `$auth` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_header_right_menu_items', function ($auth) {
    // Your code here, with $auth...
}, 10, 1);
```

**Related:** [`fluent_community/before_header_right_menu_items`](#fluent-community-before-header-right-menu-items) · [`fluent_community/after_portal_sidebar`](#fluent-community-after-portal-sidebar)

<a id="fluent-community-after-portal-sidebar"></a>

## `fluent_community/after_portal_sidebar`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints at the very bottom of the sidebar column, after the SPA mount point.

Core attaches the sidebar footer here. The footer holds the upgrade or wp-admin shortcut, the settings cog and the "Powered by" line. Core prints it only when the header has already rendered, which it checks with `did_action('fluent_community/after_header_right_menu_items')`. If the header has not rendered, the core callback prints nothing here. Instead, for site admins, it adds a settings cog to `fluent_community/before_header_menu_items`. The hook does not fire in the `ajax` context.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/main_sidebar.php:161` | `$fluentCommunityContext` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_portal_sidebar', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/after_sidebar_wrap`](#fluent-community-after-sidebar-wrap) · [`fluent_community/after_header_right_menu_items`](#fluent-community-after-header-right-menu-items)

<a id="fluent-community-after-registration-form"></a>

## `fluent_community/after_registration_form`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints at the bottom of the signup card, below the "Already have an account?" link.

It fires from `app/Views/auth/user_invitation.php`. That template renders both plain signup and signup that accepts an invitation. The hook does not run on the login or password-reset forms. It takes no arguments, and nothing in core or Pro listens.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/auth/user_invitation.php:59` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_registration_form', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/before_registration_form`](#fluent-community-before-registration-form)

<a id="fluent-community-after-sidebar-wrap"></a>

## `fluent_community/after_sidebar_wrap`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints right after the `#fcom_sidebar_wrap` element closes, before the mobile menu mount point.

It pairs with `fluent_community/before_sidebar_wrap` and is also skipped in the `ajax` context. Three things render in order at the foot of the sidebar. First this hook, then the empty `#fcom_menu_sidebar` div that the SPA mounts into, then `fluent_community/after_portal_sidebar`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/main_sidebar.php:159` | `$fluentCommunityContext` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/after_sidebar_wrap', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/before_sidebar_wrap`](#fluent-community-before-sidebar-wrap) · [`fluent_community/after_portal_sidebar`](#fluent-community-after-portal-sidebar)

<a id="fluent-community-before-auth-form-header"></a>

## `fluent_community/before_auth_form_header`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Prints above the heading of an auth form, with the form type as its argument.

It has three call sites, and the position differs. On the signup template and the native login template, it fires as the first child of `#fcom_user_onboard_wrap`, above the header block. On the FluentAuth login markup, it fires inside `.fcom_onboard_header`, directly above the title. Core uses it to print the "X has invited you…" banner. Core adds that callback inside the form render method, and only when an invitation is present.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$formType` | `string` | `login` or `signup`. The password-reset screen and the logged-in invitation-accept screen do not fire this hook. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/auth/login_form.php:10` | `'login'` (string) |
| Core | `fluent-community/app/Views/auth/user_invitation.php:11` | `'signup'` (string) |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:917` | `'login'` (string) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_auth_form_header', function ($formType) {
    // Your code here, with $formType...
}, 10, 1);
```

**Related:** [`fluent_community/before_registration_form`](#fluent-community-before-registration-form)

<a id="fluent-community-before-header-logo"></a>

## `fluent_community/before_header_logo`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside the header's left group, between the mobile menu button and the logo.

It fires from `app/Views/portal/header.php`. So it runs on every surface that renders the standard header: the standalone portal, the two theme frame templates and the Gutenberg block. An empty `#fcom_before_logo` div sits just before it as a client-side mount point. Your output goes into the markup as is, so escape it yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$auth` | `\FluentCommunity\App\Models\XProfile` | The current member's profile, or `null` for a guest. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/header.php:34` | `$auth` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_header_logo', function ($auth) {
    // Your code here, with $auth...
}, 10, 1);
```

**Related:** [`fluent_community/after_header_logo`](#fluent-community-after-header-logo)

<a id="fluent-community-before-header-menu-items"></a>

## `fluent_community/before_header_menu_items`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints in the header's right-hand menu list, between the notification bell and the account menu.

The name suggests the main navigation, but the hook fires inside `ul.fcom_user_context_menu_items` on the right of the header. For the main menu, use `fluent_community/after_header_menu`. It is the only header hook that receives the render context as a second argument. Core adds the admin settings cog here on pages where the sidebar footer is not drawn.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$auth` | `\FluentCommunity\App\Models\XProfile` | The current member's profile, or `null` for a guest. |
| 2 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:339` | `$auth` (mixed)<br>`$context` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_header_menu_items', function ($auth, $context) {
    // Your code here, with $auth and $context...
}, 10, 2);
```

**Related:** [`fluent_community/before_header_right_menu_items`](#fluent-community-before-header-right-menu-items) · [`fluent_community/after_header_menu`](#fluent-community-after-header-menu)

<a id="fluent-community-before-header-right-menu-items"></a>

## `fluent_community/before_header_right_menu_items`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints as the first item of the header's right-hand `ul.fcom_user_context_menu_items`.

You are inside a `<ul>`, so print complete `<li>` elements. It runs before the search placeholder, the dark-mode toggle and the notification bell. On admin routes, core uses it to show the "Customize Colors" entry to site administrators.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$auth` | `\FluentCommunity\App\Models\XProfile` | The current member's profile, or `null` for a guest. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:271` | `$auth` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_header_right_menu_items', function ($auth) {
    // Your code here, with $auth...
}, 10, 1);
```

**Related:** [`fluent_community/after_header_right_menu_items`](#fluent-community-after-header-right-menu-items) · [`fluent_community/before_header_menu_items`](#fluent-community-before-header-menu-items)

<a id="fluent-community-before-js-loaded"></a>

## `fluent_community/before_js_loaded`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 2
- **When it fires:** Prints after the portal app markup and before the scripts, at the end of `<body>` on the standalone portal page.

It is the last hook before the SPA bundle is printed. Use it for JavaScript that the app expects to be defined already. In headless mode, core prints every `js_vars` entry here as a global variable, such as `fluentComAdmin` and `fcom_portal_general`. Pro's emoji module prints the CSS for its emoji sprite here. The hook fires right before `fluent_community/portal_footer`. Use that hook for anything that must run after the bundle. Pro's `ShortCodeHandler::renderApp()` also fires it, but nothing calls that method, so that call site is dead code.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:66` | No parameters |
| Core | `fluent-community/app/Views/portal_page.php:68` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_js_loaded', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/portal_footer`](#fluent-community-portal-footer) · [`fluent_community/headless/before_js_loaded`](#fluent-community-headless-before-js-loaded)

<a id="fluent-community-before-portal-dom"></a>

## `fluent_community/before_portal_dom`

- **Type:** action
- **Edition:** Core
- **Call sites:** 4
- **When it fires:** Prints inside the portal wrapper, right before the app markup.

The standalone portal page, both WordPress frame templates and the Gutenberg community block all fire it. It runs before the layout paints, so it suits scripts that must run before paint. Core uses it for the sidebar-collapse anti-flicker snippet.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal_page.php:63` | No parameters |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:159` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:24` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:24` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_portal_dom', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/portal_header`](#fluent-community-portal-header)

<a id="fluent-community-before-portal-rendered"></a>

## `fluent_community/before_portal_rendered`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires in `PortalHandler::renderFullApp()` right before the portal page template renders.

It is the last point before any markup is printed. At this point the assets are enqueued, the dynamic meta data is resolved and the collapsed-sidebar `html_class` is set. PHP passes `$data` by value, so changing it has no effect. To change the payload, filter `fluent_community/portal_data_vars`. Use this hook to register late output callbacks, as the colour customiser does.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The full render payload, including `title`, `css_files`, `js_files`, `js_vars`, `isHeadless`, `route_group` and `landing_route`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:996` | `$data` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_portal_rendered', function ($data) {
    // Your code here, with $data...
}, 10, 1);
```

**Related:** [`fluent_community/portal_data_vars`](/hooks/filters/rendering#fluent-community-portal-data-vars) · [`fluent_community/rendering_headless_portal`](#fluent-community-rendering-headless-portal)

<a id="fluent-community-before-registration-form"></a>

## `fluent_community/before_registration_form`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside the signup card, above the registration form.

When FluentAuth is active, core prints the FluentAuth social login buttons here. The call site and the core callback do not match. The core callback declares a `$frameData` parameter, but `do_action()` passes no arguments. WordPress then passes an empty string, so that parameter never holds frame data. Declare your callback with no parameters.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/auth/user_invitation.php:23` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_registration_form', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/after_registration_form`](#fluent-community-after-registration-form) · [`fluent_community/before_auth_form_header`](#fluent-community-before-auth-form-header)

<a id="fluent-community-before-sidebar-wrap"></a>

## `fluent_community/before_sidebar_wrap`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints right before the `#fcom_sidebar_wrap` element in the portal sidebar.

It does not fire when the sidebar renders for the AJAX refresh endpoint (`$context` of `ajax`). So anything printed here is missing after a client-side sidebar reload. Pro's PWA module uses it as the `top` slot for install prompts. Echo your output directly.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. It is never `ajax`, because that context skips the hook. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/main_sidebar.php:31` | `$fluentCommunityContext` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/before_sidebar_wrap', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/after_sidebar_wrap`](#fluent-community-after-sidebar-wrap) · [`fluent_community/portal_sidebar`](#fluent-community-portal-sidebar)

<a id="fluent-community-block-editor-footer"></a>

## `fluent_community/block_editor_footer`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints after the editor mount point and before `</body>` in the lesson block editor document.

This document never calls `wp_footer()`. So core attaches the whole WordPress footer sequence here: footer scripts, script modules, media templates and global styles. If your output depends on those, register at a later priority.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:592` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/block_editor_footer', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/block_editor_head`](#fluent-community-block-editor-head)

<a id="fluent-community-block-editor-head"></a>

## `fluent_community/block_editor_head`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints as the last thing inside `<head>` of the standalone lesson block editor document.

The lesson editor renders its own complete HTML document in an iframe, without a theme. So `wp_head()` never runs on it. Instead, a private `fluent_block_editor/head` action runs the WordPress head routines just before this hook. Core uses this hook to link the editor stylesheets and inline the colour-scheme variables. The page exists only when the request carries `fluent_community_block_editor`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/FluentBlockEditorHandler.php:585` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/block_editor_head', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/block_editor_footer`](#fluent-community-block-editor-footer) · [`fluent_community/block_editor_settings`](/hooks/filters/rendering#fluent-community-block-editor-settings)

<a id="fluent-community-enqueue-global-assets"></a>

## `fluent_community/enqueue_global_assets`

- **Type:** action
- **Edition:** Core
- **Call sites:** 4
- **When it fires:** Fires when the portal's shared stylesheet and script bundle are enqueued.

Core's own callback does the enqueueing. So this hook does not tell you that the assets are already registered; it is the place to attach dependent assets. If you depend on `fluent_community_global` or `portal_general`, register at a later priority. `$useDefaultTheme` is false only for the Gutenberg block when the author turns off the built-in theme. In that case core skips `theme-default.css`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$useDefaultTheme` | `bool` | Whether the bundled default theme stylesheet loads along with the global one. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:254` | `true` (bool) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:130` | `$useBuildInTheme` (mixed) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:194` | `true` (bool) |
| Core | `fluent-community/Modules/Theming/TemplateLoader.php:189` | `true` (bool) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/enqueue_global_assets', function ($useDefaultTheme) {
    // Your code here, with $useDefaultTheme...
}, 10, 1);
```

<a id="fluent-community-headless-before-js-loaded"></a>

## `fluent_community/headless/before_js_loaded`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints on the auth page after the inline JavaScript variables and before the module script tags.

The auth page has no JavaScript variables of its own, so the `<script>` block before this hook is empty. This is the last hook before the deferred module scripts. Nothing in core or Pro listens.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scope` | `string` | The page scope. It is `user_registration` at the only live call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/headless_page.php:110` | `$fluentCommunityScope` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/headless/before_js_loaded', function ($scope) {
    // Your code here, with $scope...
}, 10, 1);
```

**Related:** [`fluent_community/headless/footer`](#fluent-community-headless-footer)

<a id="fluent-community-headless-content"></a>

## `fluent_community/headless/content`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Renders the body of the auth page, inside the `.fluent_com` wrapper.

One callback, registered by `AuthModdule::viewAuthPage()`, draws the whole login, signup, password-reset and invitation-acceptance UI. It branches on the requested form. The auth page always uses the `signup` layout, so the wrapper sits in the main column beside the branding panel. The banner `position` setting decides which side the panel is on. A callback you add at the default priority prints below the form; it does not replace it. To replace the form, return a non-empty string from `fluent_community/auth/pre_content` and print your own markup.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scope` | `string` | The page scope. It is `user_registration` at the only live call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/headless_page.php:94` | `$fluentCommunityScope` (mixed) |
| Core | `fluent-community/app/Views/headless_page.php:100` | `$fluentCommunityScope` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/headless/content', function ($scope) {
    // Your code here, with $scope...
}, 10, 1);
```

**Related:** [`fluent_community/auth/pre_content`](/hooks/filters/auth#fluent-community-auth-pre-content) · [`fluent_community/headless/footer`](#fluent-community-headless-footer)

<a id="fluent-community-headless-footer"></a>

## `fluent_community/headless/footer`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints as the last thing before `</body>` on the auth page, after `wp_footer()`.

The auth page sets `load_wp`, so `wp_footer()` has already run when this fires. Anything enqueued the normal way is on the page by now. Nothing in core or Pro listens.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scope` | `string` | The page scope. It is `user_registration` at the only live call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/headless_page.php:118` | `$fluentCommunityScope` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/headless/footer', function ($scope) {
    // Your code here, with $scope...
}, 10, 1);
```

**Related:** [`fluent_community/headless/head`](#fluent-community-headless-head)

<a id="fluent-community-headless-head"></a>

## `fluent_community/headless/head`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints as the last thing inside `<head>` of the auth page template, after the stylesheet links.

The scope note on `fluent_community/headless/head_early` applies here too: this is the auth page, not the portal. Use this hook for overrides that must win over the plugin stylesheets. Use `head_early` for anything those stylesheets should be able to override. `wp_head()` has already run on this template because the auth page sets `load_wp`. Pro's PWA module prints its head tags here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scope` | `string` | The page scope. It is `user_registration` at the only live call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/headless_page.php:66` | `$fluentCommunityScope` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/headless/head', function ($scope) {
    // Your code here, with $scope...
}, 10, 1);
```

**Related:** [`fluent_community/headless/head_early`](#fluent-community-headless-head-early) · [`fluent_community/headless/content`](#fluent-community-headless-content)

<a id="fluent-community-headless-head-early"></a>

## `fluent_community/headless/head_early`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside `<head>` of `headless_page.php`, before the stylesheets are linked.

This template is not the portal. Despite the name, only one place renders `app/Views/headless_page.php`: `AuthModdule::viewAuthPage()`. So every `fluent_community/headless/*` hook fires only on the FluentCommunity login, signup, reset-password and accept-invitation screens. `$scope` is always `user_registration`. Core uses this hook for the robots `noindex` tag, the canonical link and the auth banner colour variables. The portal's own head hook is `fluent_community/portal_head`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$scope` | `string` | The page scope. It is `user_registration` at the only live call site. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/headless_page.php:61` | `$fluentCommunityScope` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/headless/head_early', function ($scope) {
    // Your code here, with $scope...
}, 10, 1);
```

**Related:** [`fluent_community/headless/head`](#fluent-community-headless-head) · [`fluent_community/portal_head`](#fluent-community-portal-head)

<a id="fluent-community-on-wp-init"></a>

## `fluent_community/on_wp_init`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires on WordPress `init`, after the FluentCommunity application has booted.

Core registers its `init` callback in the `plugins_loaded` callback, right after `fluent_community/portal_loaded` fires. So modules that register on `portal_loaded` are already in place. On `init`, core first repairs a stale database schema, then fires this hook. Use it for anything that must wait for `init`: rewrite rules, registered types, or code that needs the current user.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$app` | `\FluentCommunity\Framework\Foundation\Application` | The plugin application container. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/boot/app.php:68` | `$app` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/on_wp_init', function ($app) {
    // Your code here, with $app...
}, 10, 1);
```

**Related:** [`fluent_community/portal_loaded`](#fluent-community-portal-loaded)

<a id="fluent-community-portal-action-action"></a>

## `fluent_community/portal_action_{action}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Dynamic action that fires for the value of the portal action query parameter on any portal URL.

This is the plugin's front-controller extension point. `?fcom_action=my_thing` on a portal URL fires `fluent_community/portal_action_my_thing`. The parameter name can also be a custom key from the `FLUENT_COMMUNITY_ACTION_KEY` constant or the `fluent_community/action_query_key` filter; `fcom_action` always works. Core reads the key from `$_REQUEST` and sanitises the value with `sanitize_text_field()`. The hook runs at the top of `renderFullApp()`. That is before the logged-out redirect, the profile-status checks and the role gate. So a handler receives unauthenticated requests and must do its own capability and nonce checks. Core registers `auth`, `signed_url`, `reactivate_account` and `announcement_email`. Pro adds `download_document` and `incoming_webhook`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$requestData` | `array` | The raw `$_GET` superglobal, not sanitised. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:870` | `$_GET` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_action_{action}', function ($requestData) {
    // Your code here, with $requestData...
}, 10, 1);
```

**Related:** [`fluent_community/rendering_path_ssr_{pathParts}`](#fluent-community-rendering-path-ssr-pathParts)

<a id="fluent-community-portal-action-auth"></a>

## `fluent_community/portal_action_auth`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a request asks for the portal's authentication screens.

It runs before the portal prints any HTML. There are two ways in: the action query argument and a readable auth path. Only the auth path adds a derived `form` to the payload, so do not rely on `form` being there. One request can use both ways. So a listener that does not end the request may run twice. The payload is raw query data; it is not sanitised or unslashed. By convention, a listener renders the screen and stops the request. Core's auth module does this at the default priority. A second renderer prints duplicate output, unless it runs earlier and exits.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$requestData` | `array` | The raw query arguments, sometimes with a derived `form`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:888` | `$requestData` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_action_auth', function ($requestData) {
    // Your code here, with $requestData...
}, 10, 1);
```

**Related:** [`fluent_community/action_query_key`](/hooks/filters/miscellaneous#fluent-community-action-query-key) · [`fluent_community/auth_paths`](/hooks/filters/auth#fluent-community-auth-paths)

<a id="fluent-community-portal-content-pre-render"></a>

## `fluent_community/portal_content_pre_render`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires inside the portal app container, so a listener can print a server-rendered first paint for the current route.

Vue's `mount()` empties this container before it renders. Only crawlers, and the browser before the app starts, see what you print here, so it does not need to match the Vue markup. The argument holds the resolved `route` and `model`, so you do not need to query for the same record again.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/portal.php:21` | `isset($preRenderContext) ? $preRenderContext : []` (array) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_content_pre_render', function ($preRenderContext) {
    // Your code here, with $preRenderContext...
}, 10, 1);
```

**Related:** [`fluent_community/portal_page_meta`](/hooks/filters/rendering#fluent-community-portal-page-meta)

<a id="fluent-community-portal-footer"></a>

## `fluent_community/portal_footer`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 2
- **When it fires:** Prints near the end of `<body>` on the standalone portal page, after `fluent_community/before_js_loaded`.

It fires from `app/Views/portal_page.php`. Pro's `ShortCodeHandler::renderApp()` also fires it, but nothing calls that method. On non-headless renders it runs before `wp_footer()`. In headless mode, core prints the SPA module script tags from a callback on this hook at the default priority. So use a later priority for code that must come after the bundle. Pro prints its custom JS snippet here at priority 999. Core also prints the colour customiser script here. The theme-framed portal uses `fluent_community/template_footer` instead.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:67` | No parameters |
| Core | `fluent-community/app/Views/portal_page.php:69` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_footer', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/portal_head`](#fluent-community-portal-head) · [`fluent_community/template_footer`](#fluent-community-template-footer)

<a id="fluent-community-portal-head"></a>

## `fluent_community/portal_head`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside the `<head>` of the standalone portal page, after the plugin's colour variables.

This is the head hook for the standalone SPA page. It fires from `app/Views/portal_page.php`, the template used when the portal renders itself and not through a WordPress theme. For the theme-framed portal, use `fluent_community/template_header`. Pro registers its custom CSS on both. Echo your output directly; the return value is ignored.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal_page.php:59` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_head', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/template_header`](#fluent-community-template-header) · [`fluent_community/portal_footer`](#fluent-community-portal-footer)

<a id="fluent-community-portal-head-meta"></a>

## `fluent_community/portal_head_meta`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Prints inside `<head>` of the standalone portal page, after the SEO and Open Graph tags.

It fires only on the branch that skips `wp_head()`. That is when `fluent_community/portal_page_headless` stays at its default `true`. With classic rendering this hook never runs. So also attach anything essential to `fluent_community/portal_head`, which fires on both branches. It runs after the description, `og:` and `twitter:` tags, the canonical link, the JSON-LD block and the `theme-color` tag. It suits robots directives. Pro's sitemap module prints a `noindex` tag here.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$landingRoute` | `string` | The resolved route group for the request, for example `feed_view`, `course_view`, `user_profile`, or empty. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal_page.php:36` | `$landing_route` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_head_meta', function ($landingRoute) {
    // Your code here, with $landingRoute...
}, 10, 1);
```

**Related:** [`fluent_community/portal_head`](#fluent-community-portal-head) · [`fluent_community/render_default_touch_icon`](/hooks/filters/rendering#fluent-community-render-default-touch-icon)

<a id="fluent-community-portal-header"></a>

## `fluent_community/portal_header`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 6
- **When it fires:** Renders the portal header bar for a given render context.

Core attaches the default header renderer, as it does for the sidebar. So your callbacks add to the header and do not replace it. `$context` is `headless`, `wp`, or `block_editor`. The sidebar also has an `ajax` context; the header does not. To add items inside the default header, use the smaller hooks `fluent_community/before_header_menu_items` and `fluent_community/after_header_right_menu_items`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:49` | `'headless'` (string) |
| Core | `fluent-community/app/Views/portal/portal.php:4` | `'headless'` (string) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:163` | `$contenx` (mixed) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:203` | `'headless'` (string) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:27` | `'wp'` (string) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:27` | `'wp'` (string) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_header', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/portal_sidebar`](#fluent-community-portal-sidebar)

<a id="fluent-community-portal-html"></a>

## `fluent_community/portal_html`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Renders the portal application markup inside the `.fluent_com` wrapper of the standalone portal page.

Core attaches the `portal.portal` view at the default priority. That view draws the header, the sidebar column and the `#fluent_com_portal` mount point that the Vue app takes over. A callback you add prints after that markup. To replace the app shell, remove the core action first. Only `app/Views/portal_page.php` fires this hook. The WordPress frame templates and the Gutenberg block build the same structure inline and do not fire it.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal_page.php:65` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_html', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/before_portal_dom`](#fluent-community-before-portal-dom) · [`fluent_community/portal_header`](#fluent-community-portal-header)

<a id="fluent-community-portal-loaded"></a>

## `fluent_community/portal_loaded`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires on `plugins_loaded` once the FluentCommunity application container exists.

This is the earliest safe extension point. The container, the helper functions and Action Scheduler are available. WordPress `init` has not run yet, so do not register post types, taxonomies or translations here. Core loads its own `Modules/` from this hook, and Pro boots from it. That is why Pro modules are always available by the time `fluent_community/on_wp_init` runs.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$app` | `\FluentCommunity\Framework\Foundation\Application` | The plugin application container. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/boot/app.php:39` | `$app` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_loaded', function ($app) {
    // Your code here, with $app...
}, 10, 1);
```

**Related:** [`fluent_community/on_wp_init`](#fluent-community-on-wp-init)

<a id="fluent-community-portal-render-for-user"></a>

## `fluent_community/portal_render_for_user`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires on a full portal render for a signed-in member with an active profile.

It runs only after the status and role checks pass, and only when an `XProfile` exists. Guests and blocked, pending or deactivated members never reach it. For site administrators, core uses it to schedule the daily and hourly Action Scheduler jobs again if they are missing. So it also works as the plugin's "someone is here, keep cron alive" signal. Pro's leaderboard module renews the member's points here. It runs on every portal page load, so keep the work cheap.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$xprofile` | `\FluentCommunity\App\Models\XProfile` | The viewing member's profile. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:967` | `$xprofile` (XProfile) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_render_for_user', function ($xprofile) {
    // Your code here, with $xprofile...
}, 10, 1);
```

**Related:** [`fluent_community/portal/viewed`](#fluent-community-portal-viewed)

<a id="fluent-community-portal-sidebar"></a>

## `fluent_community/portal_sidebar`

- **Type:** action
- **Edition:** Core <span class="edition-note">(also fired by Pro)</span>
- **Call sites:** 7
- **When it fires:** Renders the portal's left sidebar navigation for a given render context.

Core attaches the sidebar renderer itself. So a callback you add prints after the sidebar and does not replace it. The `$context` argument tells you where the sidebar is drawn. It is `headless` for the SPA and `wp` for the theme frame templates. It is `block_editor` for the Gutenberg block in edit mode. It is `ajax` when `OptionController::getSidebarMenuHtml()` buffers the markup for a client-side refresh.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, `block_editor`, or `ajax`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Hooks/Handlers/ShortCodeHandler.php:56` | `'headless'` (string) |
| Core | `fluent-community/app/Http/Controllers/OptionController.php:37` | `'ajax'` (string) |
| Core | `fluent-community/app/Views/portal/portal.php:10` | `'headless'` (string) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:170` | `$contenx` (mixed) |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:211` | `'headless'` (string) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:33` | `'wp'` (string) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:33` | `'wp'` (string) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal_sidebar', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/portal_header`](#fluent-community-portal-header)

<a id="fluent-community-portal-not-logged-in"></a>

## `fluent_community/portal/not_logged_in`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires when a logged-out visitor opens a portal URL on a community that is not publicly accessible.

The redirect runs on the next line, followed by `exit()`. So a callback cannot cancel the redirect or change where it goes. Use this hook to log the visit or to set a cookie before the visitor leaves. `$authUrl` is the auth URL an administrator set, unless it points back into the portal. Otherwise it is the internal auth page with a `redirect_to` back to the requested path. With no internal auth page, it is `wp_login_url()`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$authUrl` | `string` | The URL the visitor is about to be sent to. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:923` | `$authUrl` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal/not_logged_in', function ($authUrl) {
    // Your code here, with $authUrl...
}, 10, 1);
```

**Related:** [`fluent_community/portal/viewed`](#fluent-community-portal-viewed) · [`fluent_community/auth/login_url`](/hooks/filters/auth#fluent-community-auth-login-url)

<a id="fluent-community-portal-viewed"></a>

## `fluent_community/portal/viewed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires once per portal page load, after the logged-out check and before the profile-status and role checks.

It takes no arguments and does not tell you who is viewing, so resolve the current user yourself. It runs after the logged-out redirect. So a guest reaches it only on a publicly accessible portal. It runs before the pending, deactivated and role checks. So it also fires for a member whom those checks then stop with an error page. REST API traffic from the SPA does not fire it; only the full-page render does.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:929` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/portal/viewed', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/portal/not_logged_in`](#fluent-community-portal-not-logged-in) · [`fluent_community/portal_render_for_user`](#fluent-community-portal-render-for-user)

<a id="fluent-community-rendering-headless-portal"></a>

## `fluent_community/rendering_headless_portal`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires while a portal page is prepared in headless mode, in place of the classic asset enqueue.

Headless mode is the shipped default, because `Modules\FeaturesHandler` returns `true` from `fluent_community/portal_page_headless`. In this mode WordPress asset enqueueing is skipped. Core answers this hook by registering callbacks on `fluent_community/portal_head`, `fluent_community/before_js_loaded` and `fluent_community/portal_footer`. Those callbacks print the stylesheet and module script tags by hand. If you replace the core callback, you must print those assets yourself. When the filter returns false, `PortalHandler::loadClassicPortalAssets()` runs instead and this hook never fires. Despite the name, it has nothing to do with `app/Views/headless_page.php`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$data` | `array` | The render payload, including `css_files`, `js_files`, `header_js_files` and `js_vars`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:988` | `$data` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/rendering_headless_portal', function ($data) {
    // Your code here, with $data...
}, 10, 1);
```

**Related:** [`fluent_community/portal_page_headless`](/hooks/filters/rendering#fluent-community-portal-page-headless) · [`fluent_community/portal_head`](#fluent-community-portal-head)

<a id="fluent-community-rendering-path-ssr-pathParts"></a>

## `fluent_community/rendering_path_ssr_{pathParts}`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Dynamic action that fires for the first segment of the requested portal path, before the SPA renders.

The placeholder is `$pathParts[0]`, the segment right after the portal slug. So `/portal/checkout/x` fires `fluent_community/rendering_path_ssr_checkout`. Use this hook to render a route on the server instead of handing it to the Vue app. The FluentCart checkout, Pro's certificate verification page and Pro's sitemap generator use it. Like `fluent_community/portal_action_{action}`, it fires before every access check. On a root-mounted install, also register the segment through `fluent_community/app_route_paths`. Otherwise the URL does not route to the portal at all.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$pathParts` | `array` | The requested path split on `/`, including the first segment. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:900` | `$pathParts` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/rendering_path_ssr_{pathParts}', function ($pathParts) {
    // Your code here, with $pathParts...
}, 10, 1);
```

**Related:** [`fluent_community/app_route_paths`](/hooks/filters/rendering#fluent-community-app-route-paths) · [`fluent_community/portal_action_{action}`](#fluent-community-portal-action-action)

<a id="fluent-community-sidebar-link-after-delete"></a>

## `fluent_community/sidebar_link/after_delete`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires after a custom portal sidebar link is deleted.

You still receive the in-memory model, but the row is already gone from the database.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$link` | `\FluentCommunity\App\Models\SidebarLink` | The deleted link. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:920` | `$link` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/sidebar_link/after_delete', function ($link) {
    // Your code here, with $link...
}, 10, 1);
```

**Related:** [`fluent_community/sidebar_link/before_delete`](#fluent-community-sidebar-link-before-delete)

<a id="fluent-community-sidebar-link-before-delete"></a>

## `fluent_community/sidebar_link/before_delete`

- **Type:** action
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Fires just before a custom portal sidebar link is deleted.

The record is still readable here. Only delete has hooks; saving a link fires no matching hook.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$link` | `\FluentCommunity\App\Models\SidebarLink` | The link about to be deleted. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:916` | `$link` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/sidebar_link/before_delete', function ($link) {
    // Your code here, with $link...
}, 10, 1);
```

**Related:** [`fluent_community/sidebar_link/after_delete`](#fluent-community-sidebar-link-after-delete)

<a id="fluent-community-template-footer"></a>

## `fluent_community/template_footer`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Prints at the end of `<body>` in the WordPress theme frame templates, after `wp_footer()`.

Core renders the mobile bottom menu here. The Gutenberg community block also fires it, but indirectly: the block adds the call to `wp_footer` at priority 99. So the order against other footer output differs between the block and the frame templates.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:186` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:49` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:47` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/template_footer', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/template_header`](#fluent-community-template-header) · [`fluent_community/portal_footer`](#fluent-community-portal-footer)

<a id="fluent-community-template-header"></a>

## `fluent_community/template_header`

- **Type:** action
- **Edition:** Core
- **Call sites:** 3
- **When it fires:** Prints inside `<head>` of the WordPress theme frame templates, after `wp_head()`.

It applies to the `fluent-community-frame.php` and `fluent-community-frame-full.php` page templates. Those are the theme-integrated portal, not the standalone SPA page. The Gutenberg community block also fires it, from a `wp_head` callback at the default priority. Pro registers PWA meta tags and custom CSS on this hook and on `fluent_community/portal_head`. Use both hooks for head output that must appear on every portal variant.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Gutenberg/EditorBlock.php:134` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:18` | No parameters |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:18` | No parameters |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/template_header', function () {
    // Your code here...
}, 10, 0);
```

**Related:** [`fluent_community/portal_head`](#fluent-community-portal-head) · [`fluent_community/template_footer`](#fluent-community-template-footer)

<a id="fluent-community-theme-body-atts"></a>

## `fluent_community/theme_body_atts`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Prints extra attributes into the `<body>` tag of the theme frame templates.

Your output goes as is into the opening tag, right after `body_class()`. So print `key="value"` pairs and escape them yourself. A return value does nothing. Core uses it for Blocksy support, based on the theme name passed in.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$themeName` | `string` | The active theme's directory slug, from `get_option('template')`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:21` | `$fluentCommunityThemeName` (mixed) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:21` | `$fluentCommunityThemeName` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/theme_body_atts', function ($themeName) {
    // Your code here, with $themeName...
}, 10, 1);
```

**Related:** [`fluent_community/theme_content`](#fluent-community-theme-content)

<a id="fluent-community-theme-content"></a>

## `fluent_community/theme_content`

- **Type:** action
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Renders the WordPress page content area inside the community frame layout.

Core attaches `TemplateLoader::renderWpContent()` at priority 10. So callbacks you add at a later priority print after the theme content. To take over the region, remove the default first. The FluentCart checkout integration does this with `remove_all_actions('fluent_community/theme_content', 10)`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$themeName` | `string` | The active theme's directory slug. |
| 2 | `$layout` | `string` | `default` for the standard frame, `full` for the full-width frame template. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame-full.php:38` | `$fluentCommunityThemeName` (mixed)<br>`'full'` (string) |
| Core | `fluent-community/Modules/Theming/templates/fluent-community-frame.php:37` | `$fluentCommunityThemeName` (mixed)<br>`'default'` (string) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/theme_content', function ($themeName, $layout) {
    // Your code here, with $themeName and $layout...
}, 10, 2);
```

**Related:** [`fluent_community/theme_body_atts`](#fluent-community-theme-body-atts)

<a id="fluent-community-top-menu-right-items"></a>

## `fluent_community/top_menu_right_items`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Renders the right-hand group of the portal header: search, notifications and the account menu.

Core attaches `PortalHandler::renderTopMenuRightItems()` at the default priority. So a callback you add prints beside the default block and does not replace it. To take over the region, remove the core action. To add items inside the default list, use the smaller hooks `fluent_community/before_header_right_menu_items` and `fluent_community/after_header_right_menu_items`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$context` | `string` | Render context: `headless`, `wp`, or `block_editor`. In the `headless` context core skips the server-rendered notification bell, because the SPA draws its own. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Views/portal/header.php:58` | `$context` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/top_menu_right_items', function ($context) {
    // Your code here, with $context...
}, 10, 1);
```

**Related:** [`fluent_community/before_header_right_menu_items`](#fluent-community-before-header-right-menu-items) · [`fluent_community/after_header_right_menu_items`](#fluent-community-after-header-right-menu-items)

