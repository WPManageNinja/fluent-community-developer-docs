---
title: "Auth Filters"
description: "Auth filter hooks for FluentCommunity."
---

# Auth Filters

25 unique filter hooks currently map to this category, across 26 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/allow_auto_login_by_url`](#fluent-community-allow-auto-login-by-url) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:62` |
| [`fluent_community/autg/password_confirmation`](#fluent-community-autg-password-confirmation) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:342` |
| [`fluent_community/auth_paths`](#fluent-community-auth-paths) | Core | 1 | `fluent-community/app/Services/Helper.php:579` |
| [`fluent_community/auth/after_login_redirect_url`](#fluent-community-auth-after-login-redirect-url) | Core | 2 | `fluent-community/Modules/Auth/AuthModdule.php:51` |
| [`fluent_community/auth/after_login_with_invitation`](#fluent-community-auth-after-login-with-invitation) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:792` |
| [`fluent_community/auth/after_signup_redirect_url`](#fluent-community-auth-after-signup-redirect-url) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:674` |
| [`fluent_community/auth/disable_rate_limit`](#fluent-community-auth-disable-rate-limit) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:537` |
| [`fluent_community/auth/invitation`](#fluent-community-auth-invitation) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:142` |
| [`fluent_community/auth/login_fields`](#fluent-community-auth-login-fields) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:322` |
| [`fluent_community/auth/login_url`](#fluent-community-auth-login-url) | Core | 1 | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1448` |
| [`fluent_community/auth/lost_password_url`](#fluent-community-auth-lost-password-url) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:317` |
| [`fluent_community/auth/password_confirmation`](#fluent-community-auth-password-confirmation) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:344` |
| [`fluent_community/auth/password_toggle_enabled`](#fluent-community-auth-password-toggle-enabled) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:260` |
| [`fluent_community/auth/pre_content`](#fluent-community-auth-pre-content) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:306` |
| [`fluent_community/auth/registration_enabled`](#fluent-community-auth-registration-enabled) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:357` |
| [`fluent_community/auth/settings`](#fluent-community-auth-settings) | Core | 1 | `fluent-community/app/Services/AuthenticationService.php:102` |
| [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:247` |
| [`fluent_community/auth/signup_verification_email_body`](#fluent-community-auth-signup-verification-email-body) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:396` |
| [`fluent_community/auth/signup_verification_mail_subject`](#fluent-community-auth-signup-verification-mail-subject) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:411` |
| [`fluent_community/auth/two_factor_enabled`](#fluent-community-auth-two-factor-enabled) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:365` |
| [`fluent_community/create_invitation_link`](#fluent-community-create-invitation-link) | Core | 1 | `fluent-community/Modules/Auth/Classes/InvitationController.php:129` |
| [`fluent_community/default_redirect_url`](#fluent-community-default-redirect-url) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:889` |
| [`fluent_community/get_auth_settings`](#fluent-community-get-auth-settings) | Core | 1 | `fluent-community/app/Http/Controllers/AdminController.php:543` |
| [`fluent_community/terms_policy_url`](#fluent-community-terms-policy-url) | Core | 1 | `fluent-community/Modules/Auth/AuthHelper.php:234` |
| [`fluent_community/update_auth_settings`](#fluent-community-update-auth-settings) | <span class="pro-badge">PRO</span> | 1 | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:483` |

<a id="fluent-community-allow-auto-login-by-url"></a>

## `fluent_community/allow_auto_login_by_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether a signed URL logs its recipient in automatically.

Email links such as notification, digest and email preference links use signed URLs. A signed URL carries the portal action key set to `signed_url` and an `fcom_url_hash` token. The action key is `fcom_action` unless the site configures another key. The token resolves to a user and expires after two days. The filter runs only when no user is logged in and the token resolves to a user. By default it refuses users who can `delete_pages`, such as editors and administrators. This stops a forwarded email from handing over a privileged session. If you return `true` for every user, you remove that protection. The handler then redirects the visitor to the same URL without the action key and the token. This happens whether or not the login happened.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$willAutoLogin` | `bool` | Whether to log the user in. `false` for users who can `delete_pages`. |
| 2 | `$targetUser` | `\WP_User` | The user the signed URL resolved to. |

**Return:** `bool`. The handler checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:62` | `!user_can($tagetUser, 'delete_pages')` (mixed)<br>`$tagetUser` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/allow_auto_login_by_url', function ($willAutoLogin, $targetUser) {
    // Change $willAutoLogin here, using the other arguments if needed...
    return $willAutoLogin;
}, 10, 2);
```

**Related:** [`fluent_community/portal_action_{action}`](/hooks/actions/rendering#fluent-community-portal-action-action)

<a id="fluent-community-autg-password-confirmation"></a>

## `fluent_community/autg/password_confirmation`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the registration form asks for the password twice, under a deprecated misspelled name.

::: warning Deprecated
This hook is fired through `apply_filters_deprecated()` as of 2.7.8. Use `fluent_community/auth/password_confirmation` instead.
:::

Core still runs it through `apply_filters_deprecated()`, deprecated since 2.7.8. A callback still runs, but WordPress raises a deprecation notice when `WP_DEBUG` is on. Its return value becomes the input of the correctly spelled filter `fluent_community/auth/password_confirmation`, which has the final say. Move your callbacks to that filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isRequired` | `bool` | Whether password confirmation is required. `true` by default. |

**Return:** `bool`. Core passes it on as the default for `fluent_community/auth/password_confirmation`.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:342` | `true` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/autg/password_confirmation', function ($isRequired) {
    // Change $isRequired here...
    return $isRequired;
}, 10, 1);
```

**Related:** [`fluent_community/auth/password_confirmation`](#fluent-community-auth-password-confirmation)

<a id="fluent-community-auth-paths"></a>

## `fluent_community/auth_paths`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Sets the portal paths for the login, signup and password reset screens.

The keys are `login`, `signup` and `reset_password`. The defaults are `login`, `signup` and `reset-password`. A key you leave out keeps its default. An empty value for a screen turns that path off. If you return anything that is not an array, the plugin ignores the filter and uses the defaults. Each slug must be lowercase letters and digits with single hyphens between them, at most 64 characters. It must not match a portal route or a slug from an earlier screen in the same array. An invalid slug falls back to its default, or turns off when the default is taken too. When the portal is at the site root, a slug that matches a published page or post turns off, so that page keeps its URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$paths` | `array` | `login`, `signup` and `reset_password` slugs. |

**Return:** `array`. A non-array return is ignored. Invalid slugs fall back.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/Helper.php:579` | `$defaults` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth_paths', function ($paths) {
    // Change $paths here...
    return $paths;
}, 10, 1);
```

**Related:** [`fluent_community/app_route_paths`](/hooks/filters/rendering#fluent-community-app-route-paths)

<a id="fluent-community-auth-after-login-redirect-url"></a>

## `fluent_community/auth/after_login_redirect_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 2
- **When it fires:** Filters where a member goes after logging in through the community auth page.

Two call sites reach different login flows. The first is the plugin's own AJAX login handler, which runs only when FluentAuth is not available. The second is a callback on `fluent_auth/login_redirect_url`, which runs only when the request carries `is_fcom_auth` and `fcom_redirect`. Logins anywhere else on the site never reach this filter. The AJAX handler also fires it for a user who is already logged in. Core validates a `redirect_to` or `fcom_redirect` value with `wp_validate_redirect()` against the portal base before the filter runs. On the AJAX path, an invitation can replace the value first through `fluent_community/auth/after_login_with_invitation`. Core does not validate your return value again on the AJAX path. It sends the URL to the browser as it is.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$redirectUrl` | `string` | The resolved destination. The portal base URL by default. |
| 2 | `$user` | `\WP_User` | The user who logged in. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:51` | `$redirectUrl` (mixed)<br>`$user` (User) |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:807` | `$redirectUrl` (mixed)<br>`$user` (User) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/after_login_redirect_url', function ($redirectUrl, $user) {
    // Change $redirectUrl here, using the other arguments if needed...
    return $redirectUrl;
}, 10, 2);
```

**Related:** [`fluent_community/auth/after_signup_redirect_url`](#fluent-community-auth-after-signup-redirect-url) · [`fluent_community/auth/after_login_with_invitation`](#fluent-community-auth-after-login-with-invitation)

<a id="fluent-community-auth-after-login-with-invitation"></a>

## `fluent_community/auth/after_login_with_invitation`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters where a member goes after logging in with an invitation token on the request.

Core's callback does the real work. It validates the token and syncs the member's profile. It adds the user to the invited space as `student` for a course or `member` otherwise. For an email invitation it marks the invitation `accepted`. For a link invitation it counts one more use when the user is new to the space. It returns the space permalink, or the portal base URL when the invitation has no space. An invalid token returns a `WP_Error`. The login handler uses the result only when it is truthy and not a `WP_Error`. If you return `null`, the normal redirect stays. This filter runs before `fluent_community/auth/after_login_redirect_url`. That filter receives the resulting URL and can still change it.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$redirectUrl` | `mixed` | `null` on entry. |
| 2 | `$user` | `\WP_User` | The user who just logged in. |
| 3 | `$invitationToken` | `string` | The submitted invitation token. |

**Return:** `string`. A URL, or `null` or a `WP_Error` to keep the default redirect.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:792` | `null` (mixed)<br>`$user` (User)<br>`$invitationToken` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/after_login_with_invitation', function ($redirectUrl, $user, $invitationToken) {
    // Change $redirectUrl here, using the other arguments if needed...
    return $redirectUrl;
}, 10, 3);
```

**Related:** [`fluent_community/auth/after_login_redirect_url`](#fluent-community-auth-after-login-redirect-url) · [`fluent_community/auth/invitation`](#fluent-community-auth-invitation)

<a id="fluent-community-auth-after-signup-redirect-url"></a>

## `fluent_community/auth/after_signup_redirect_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters where a new member goes after completing registration.

Core attaches the invitation handler here. When the request carries a valid `invitation_token` and the emails match, the handler adds the new account to the invited space and returns the space permalink. It marks an email invitation `accepted`, and counts one more use for a link invitation. The third argument is the raw `$_REQUEST` array, not sanitized. When a user who is already logged in posts the signup form, core removes `invitation_token` from it, so that request cannot accept an invitation. When the new user can access the portal, the front end receives the URL twice: as `redirect_url` and inside the success HTML. When the user cannot access the portal, the response does not use the URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$redirectUrl` | `string` | The destination: the portal base URL or a validated `redirect_to`. |
| 2 | `$user` | `\FluentCommunity\App\Models\User` | The newly registered user. Core syncs the profile first when the user can access the portal. |
| 3 | `$postedData` | `array` | The raw `$_REQUEST` payload, including `invitation_token` when present. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:674` | `$redirectUrl` (mixed)<br>`$user` (User)<br>`$canAcceptInvitation ? $_REQUEST : Arr::except($_REQUEST, [ 'invitation_token…` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/after_signup_redirect_url', function ($redirectUrl, $user, $postedData) {
    // Change $redirectUrl here, using the other arguments if needed...
    return $redirectUrl;
}, 10, 3);
```

**Related:** [`fluent_community/auth/after_login_redirect_url`](#fluent-community-auth-after-login-redirect-url)

<a id="fluent-community-auth-disable-rate-limit"></a>

## `fluent_community/auth/disable_rate_limit`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether to skip the login and signup rate limit for this request.

The limit is ten attempts per IP address per five minutes. A transient stores the counter, and the login and registration endpoints share it. If you return `true`, the handler skips the check and does not count the attempt, so the request also does not count toward a later limit. The filter receives nothing about the request. To scope the exemption, inspect `$_SERVER` or the request yourself.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$disabled` | `bool` | Whether to skip rate limiting. `false` by default. |

**Return:** `bool`. The handler checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:537` | `false` (bool) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/disable_rate_limit', function ($disabled) {
    // Change $disabled here...
    return $disabled;
}, 10, 1);
```

<a id="fluent-community-auth-invitation"></a>

## `fluent_community/auth/invitation`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the invitation record that an invitation token in the auth page URL resolves to.

The value starts as `null`. Core's `InvitationHandler` returns the matching row with status `pending` or `active`. The auth page calls `isValid()` on the result right away and drops anything that fails. It then reads `message` (the invited email), `post_id` (the space) and `message_rendered` (the token) from it. This filter only resolves the token for the auth page. The signup endpoint and the invitation accept handlers query the `Invitation` model directly. Records from your own storage therefore do not work end to end.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$invitation` | `mixed` | The resolved invitation. `null` before core answers. |
| 2 | `$token` | `string` | The raw `invitation_token` query parameter. |

**Return:** `\FluentCommunity\Modules\Auth\Classes\Invitation` or `null`. Return an object with an `isValid()` method, or `null` for an unknown token.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:142` | `null` (mixed)<br>`$inivtationToken` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/invitation', function ($invitation, $token) {
    // Change $invitation here, using the other arguments if needed...
    return $invitation;
}, 10, 2);
```

**Related:** [`fluent_community/auth/show_invitation_for_user`](/hooks/actions/auth#fluent-community-auth-show-invitation-for-user) · [`fluent_community/auth/after_login_with_invitation`](#fluent-community-auth-after-login-with-invitation)

<a id="fluent-community-auth-login-fields"></a>

## `fluent_community/auth/login_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the login field definitions shown on the admin auth settings screen.

Core calls this filter only when it builds the admin auth settings. The result goes into `login.form.fields` before `fluent_community/get_auth_settings` runs. No login form renders these fields. The built-in login form uses the WordPress login form markup, and FluentAuth renders its own shortcode form. The AJAX login handler validates `log` and `pwd` directly.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | Field definitions keyed by name: `username` and `password`. |

**Return:** `array`. The field map.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:322` | `array (2 keys: username, password)` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/login_fields', function ($fields) {
    // Change $fields here...
    return $fields;
}, 10, 1);
```

**Related:** [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields)

<a id="fluent-community-auth-login-url"></a>

## `fluent_community/auth/login_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the auth page URL that the portal's login and signup links point to.

It wraps `Helper::getAuthUrl()`. That returns the administrator's custom auth URL when the custom auth form type is set, and the built-in auth page otherwise. The result feeds the header login button and the `auth_url` portal variable. It also feeds the logged-out redirect when the `auth_url` setting is empty or points into the portal. It changes where visitors go, not which pages are protected. `Helper::isPublicAccessible()` controls that. If you point it back into the portal, you risk a redirect loop. Core guards against a loop only for the stored `auth_url` setting, not for this filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$authUrl` | `string` | The resolved auth page URL. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Hooks/Handlers/PortalHandler.php:1448` | `Helper::getAuthUrl()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/login_url', function ($authUrl) {
    // Change $authUrl here...
    return $authUrl;
}, 10, 1);
```

**Related:** [`fluent_community/portal/not_logged_in`](/hooks/actions/rendering#fluent-community-portal-not-logged-in) · [`fluent_community/auth/lost_password_url`](#fluent-community-auth-lost-password-url)

<a id="fluent-community-auth-lost-password-url"></a>

## `fluent_community/auth/lost_password_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the "Lost your password?" link on the community login form.

Core calls this filter only on the login screen that FluentAuth renders. In that case the default is the reset password form on the community auth page. That is the readable `reset_password` path on the built-in auth page, or the custom auth URL with `form=reset_password`. Without FluentAuth the helper would return `wp_lostpassword_url()` with a redirect back. The FluentAuth URL carries no redirect. The native login template prints `wp_lostpassword_url()` directly and does not use this filter.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$url` | `string` | The reset password URL for the current configuration. |

**Return:** `string`. An absolute URL.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:317` | `$url` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/lost_password_url', function ($url) {
    // Change $url here...
    return $url;
}, 10, 1);
```

**Related:** [`fluent_community/auth/login_url`](#fluent-community-auth-login-url)

<a id="fluent-community-auth-password-confirmation"></a>

## `fluent_community/auth/password_confirmation`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether the registration form asks for the password twice.

If you return `false`, core removes the `conf_password` field from the form. The signup handler also drops the matching rule from the `password` validation, so the form and the validation stay in step. The value passed in is the result of the deprecated `fluent_community/autg/password_confirmation` filter, which still runs first.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$isRequired` | `bool` | Whether confirmation is required. `true` by default. |

**Return:** `bool`. Core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:344` | `$isRequired` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/password_confirmation', function ($isRequired) {
    // Change $isRequired here...
    return $isRequired;
}, 10, 1);
```

**Related:** [`fluent_community/autg/password_confirmation`](#fluent-community-autg-password-confirmation) · [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields)

<a id="fluent-community-auth-password-toggle-enabled"></a>

## `fluent_community/auth/password_toggle_enabled`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Switches off the show-password button on the portal's own auth forms.

The default is true, and the plugin casts the result to bool. The second argument names the form being rendered: login, register, reset password or accept invitation. The filter affects only the server-rendered auth forms, not the portal app. It runs only when the plugin loads its own auth script. That happens when FluentAuth is not available, when the form is the signup form, or when an invitation is present.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether the button is shown. True by default. |
| 2 | `$targetForm` | `string` | `login`, `register`, `reset_password` or `accept_invitation`. |

**Return:** `bool`, cast from whatever you return.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:260` | `true` (bool)<br>`$targetForm` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/password_toggle_enabled', function ($enabled, $targetForm) {
    // Change $enabled here, using the other arguments if needed...
    return $enabled;
}, 10, 2);
```

<a id="fluent-community-auth-pre-content"></a>

## `fluent_community/auth/pre_content`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether your own output replaces the body of the auth page.

Core never prints the return value. The callback that renders the auth forms applies this filter first. If the result is not empty, the callback returns without drawing anything. So a truthy return works as a veto, and you must echo your markup inside your filter callback. If you return an empty string, the built-in login, signup, reset password and accept invitation screens stay.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$preContent` | `string` | An empty string on entry. |
| 2 | `$context` | `string` | The headless page `scope`. It is `user_registration` on the auth page. |
| 3 | `$targetForm` | `string` | The form about to render: `login`, `register`, `reset_password` or `accept_invitation`. |
| 4 | `$frameData` | `array` | Frame data: `logo`, `title`, `description`, `button_label`. |

**Return:** `string`. Any non-empty value stops the default auth markup. Core discards the string itself, so echo your own output.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:306` | `''` (string)<br>`$context` (mixed)<br>`$targetForm` (mixed)<br>`$frameData` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/pre_content', function ($preContent, $context, $targetForm, $frameData) {
    // Change $preContent here, using the other arguments if needed...
    return $preContent;
}, 10, 4);
```

**Related:** [`fluent_community/headless/content`](/hooks/actions/rendering#fluent-community-headless-content)

<a id="fluent-community-auth-registration-enabled"></a>

## `fluent_community/auth/registration_enabled`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether members can register themselves.

The base value is the WordPress `users_can_register` option. When that option is off, the plugin's `explicit_registration` setting can still turn registration on. The value controls the signup form, the "Login / Signup" button label, the signup links and the check in the registration endpoint. A valid invitation skips this check on each of those paths. So if you return `false`, you close public registration without breaking invitations.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether self-registration is open. |

**Return:** `bool`. Callers treat it as a boolean.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:357` | `$enabled` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/registration_enabled', function ($enabled) {
    // Change $enabled here...
    return $enabled;
}, 10, 1);
```

**Related:** [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields)

<a id="fluent-community-auth-settings"></a>

## `fluent_community/auth/settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the stored configuration of the login and signup screens.

Core applies it in `AuthenticationService::getAuthSettings()`, which every consumer uses. This is the place to change the auth screens. The array has a `login` branch and a `signup` branch. Each has a `banner` block (logo, title, description, colours, background) and a `form` block (title, description, button label and colours). Before the filter runs, core adds the terms field to `signup.form.fields.terms` if it is missing. `fluent_community/get_auth_settings` runs after this filter, but only for the admin settings screen.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$authSettings` | `array` | The full auth configuration, merged over the shipped defaults. |

**Return:** `array`. The configuration. Consumers read nested keys directly, so keep the `login` and `signup` shape.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Services/AuthenticationService.php:102` | `$authSettings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/settings', function ($authSettings) {
    // Change $authSettings here...
    return $authSettings;
}, 10, 1);
```

**Related:** [`fluent_community/get_auth_settings`](#fluent-community-get-auth-settings) · [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields)

<a id="fluent-community-auth-signup-fields"></a>

## `fluent_community/auth/signup_fields`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the field definitions that build and validate the registration form.

Both sides of registration read this filter. The form builder renders the fields. The AJAX handler takes from them the accepted request keys, the required field rules and each field's `sanitize_callback`. So the endpoint accepts a field you add here. It silently drops from the request a field you remove here. Core filters it in `app/Hooks/filters.php`: a terms field stored in the auth settings replaces the `terms` entry. Core removes `conf_password` after the filter when password confirmation is off. Do not rename `full_name`, `email`, `username` or `password`. The handler refers to them by name.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$fields` | `array` | Field definitions keyed by name. Each has `type`, `label` and `required`, and most have `placeholder` and `sanitize_callback`. |
| 2 | `$invitation` | `\FluentCommunity\Modules\Auth\Classes\Invitation` | The invitation being accepted when the form renders. It is `null` for an ordinary signup, during signup validation and on the admin settings screen. |

**Return:** `array`. The field map, rendered in order.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:247` | `array (6 keys: full_name, email, username, …)` (array)<br>`$invitation` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/signup_fields', function ($fields, $invitation) {
    // Change $fields here, using the other arguments if needed...
    return $fields;
}, 10, 2);
```

**Related:** [`fluent_community/auth/login_fields`](#fluent-community-auth-login-fields) · [`fluent_community/auth/password_confirmation`](#fluent-community-auth-password-confirmation)

<a id="fluent-community-auth-signup-verification-email-body"></a>

## `fluent_community/auth/signup_verification_email_body`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the body of the registration verification code email.

If your callback changes the body, core places your HTML in the message section of the redesigned verification email, through `wp_kses_post()`. Return a fragment, not a whole document. If the body is unchanged, the email uses its own default content, not this HTML. Core sends the filtered HTML on its own only when an email render filter empties the email. The plain code is passed separately, so you can build your own message around it. Core keeps only a hash of the code in a transient, so this filter is the one place where the code can be read.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$message` | `string` | The default HTML body, which already contains the code. |
| 2 | `$verificationCode` | `string` | The six-digit code, in clear text. |
| 3 | `$formData` | `array` | The submitted registration data, including `email`, `first_name` and `last_name`. |

**Return:** `string`. An HTML fragment.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:396` | `$message` (mixed)<br>`$verifcationCode` (mixed)<br>`$formData` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/signup_verification_email_body', function ($message, $verificationCode, $formData) {
    // Change $message here, using the other arguments if needed...
    return $message;
}, 10, 3);
```

**Related:** [`fluent_community/auth/signup_verification_mail_subject`](#fluent-community-auth-signup-verification-mail-subject) · [`fluent_community/auth/two_factor_enabled`](#fluent-community-auth-two-factor-enabled)

<a id="fluent-community-auth-signup-verification-mail-subject"></a>

## `fluent_community/auth/signup_verification_mail_subject`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the subject line of the registration verification code email.

It fires only when signup email verification is on. It receives only the default subject, with no user or form data, so your callback must find any dynamic values itself. The matching body filter does receive the form data.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$subject` | `string` | The default subject, which names the community. |

**Return:** `string`. The subject line, which core passes to the mailer without escaping.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:411` | `$email['subject']` (array) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/signup_verification_mail_subject', function ($subject) {
    // Change $subject here...
    return $subject;
}, 10, 1);
```

**Related:** [`fluent_community/auth/signup_verification_email_body`](#fluent-community-auth-signup-verification-email-body)

<a id="fluent-community-auth-two-factor-enabled"></a>

## `fluent_community/auth/two_factor_enabled`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters whether registration requires a verification code sent by email.

The value passed in is the result of `fluent_auth/verify_signup_email`, which core keeps for FluentAuth snippets. It is on by default. When it is on, the signup endpoint answers with a verification form instead of creating the account. The account is created only after the code is correct. Core turns it off for an invitation that carries a fixed email address, because the invitation already proves the address.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$enabled` | `bool` | Whether signup requires email verification. `true` by default. |

**Return:** `bool`. Core checks it for truthiness.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:365` | `$enabled` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/auth/two_factor_enabled', function ($enabled) {
    // Change $enabled here...
    return $enabled;
}, 10, 1);
```

**Related:** [`fluent_community/auth/signup_verification_mail_subject`](#fluent-community-auth-signup-verification-mail-subject) · [`fluent_community/auth/signup_verification_email_body`](#fluent-community-auth-signup-verification-email-body)

<a id="fluent-community-create-invitation-link"></a>

## `fluent_community/create_invitation_link`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the invitation record that a new shareable space invite link creates.

Core supplies no default. The filter starts at `null` and the free plugin has no callback. Without Pro, the create invite link endpoint returns "Something went wrong". Pro answers at priority 1 with `InvitationService::createLinkInvite()`. If you return a `WP_Error`, the moderator sees its message. Any falsy value gives the generic error. The controller then calls `getAccessUrl()` on the value you return.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$invitation` | `mixed` | The invitation to create. `null` on entry. |
| 2 | `$invitationData` | `array` | The sanitized payload after `array_filter()`: `user_id`, `space_id`, `title`, and `limit` and `expire_date` when they are not empty. The empty `email` key is always removed. |

**Return:** `\FluentCommunity\Modules\Auth\Classes\Invitation`: a saved record with a `getAccessUrl()` method. Return a `WP_Error` to fail with a message, or a falsy value to fail with the generic error.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/Classes/InvitationController.php:129` | `null` (mixed)<br>`$indivatationData` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/create_invitation_link', function ($invitation, $invitationData) {
    // Change $invitation here, using the other arguments if needed...
    return $invitation;
}, 10, 2);
```

**Related:** [`fluent_community/invitation_link_created`](/hooks/actions/auth#fluent-community-invitation-link-created)

<a id="fluent-community-default-redirect-url"></a>

## `fluent_community/default_redirect_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the fallback destination written into the FluentAuth login form.

It applies only when FluentAuth renders the login form and the query string has no `redirect_to`. Core escapes the value into a hidden `fcom_redirect` field. After login, core validates that field with `wp_validate_redirect()` against the portal base. So an off-site URL is replaced with the portal base URL.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$redirectUrl` | `string` | The default destination: the portal base URL. |

**Return:** `string`. A URL. Core validates it against the portal base before use.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:889` | `Helper::baseUrl()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/default_redirect_url', function ($redirectUrl) {
    // Change $redirectUrl here...
    return $redirectUrl;
}, 10, 1);
```

**Related:** [`fluent_community/auth/after_login_redirect_url`](#fluent-community-auth-after-login-redirect-url)

<a id="fluent-community-get-auth-settings"></a>

## `fluent_community/get_auth_settings`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the auth settings that the admin settings screen receives.

It runs only in `AdminController::getAuthSettings()`, on top of `fluent_community/auth/settings`. Before it runs, core puts the live login and signup field definitions into `login.form.fields` and `signup.form.fields`. Use this filter to change what an administrator sees or can edit. Use `fluent_community/auth/settings` to change what the auth screens use.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The auth configuration, with `form.fields` filled for both branches. |

**Return:** `array`. Core returns it to the admin app under a `settings` key.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/AdminController.php:543` | `$settings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/get_auth_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

**Related:** [`fluent_community/auth/settings`](#fluent-community-auth-settings)

<a id="fluent-community-terms-policy-url"></a>

## `fluent_community/terms_policy_url`

- **Type:** filter
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Filters the URL that the signup form's terms checkbox links to.

The default is `get_privacy_policy_url()`, which is empty until the site sets a privacy page. When the URL is empty, the checkbox label is plain text without a link. Core escapes the URL into an `<a target="_blank" rel="noopener">` link. When the administrator saves a terms field in the auth settings, that field replaces the generated label. This URL then has no effect.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$policyUrl` | `string` | The terms or privacy policy URL. `get_privacy_policy_url()` by default. |

**Return:** `string`. A URL, or an empty string for a label without a link.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthHelper.php:234` | `get_privacy_policy_url()` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/terms_policy_url', function ($policyUrl) {
    // Change $policyUrl here...
    return $policyUrl;
}, 10, 1);
```

**Related:** [`fluent_community/auth/signup_fields`](#fluent-community-auth-signup-fields)

<a id="fluent-community-update-auth-settings"></a>

## `fluent_community/update_auth_settings`

- **Type:** filter
- **Edition:** <span class="pro-badge">PRO</span>
- **Call sites:** 1
- **When it fires:** Filters the portal authentication settings just before they are saved.

Pro fires it in `ProAdminController::saveAuthSettings()`. It runs after `AuthenticationService::formatAuthSettings()` has normalised the payload. The plugin then writes the result to the option and to the week-long cache. The login and signup form field lists are added to the response after this filter, so a callback cannot see them.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$settings` | `array` | The formatted auth settings. |

**Return:** The settings array to save.

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| <span class="pro-badge">PRO</span> | `fluent-community-pro/app/Http/Controllers/ProAdminController.php:483` | `$formattedSettings` (mixed) |

### Example

To change the value, add a callback with `add_filter()` and return the value:

```php
add_filter('fluent_community/update_auth_settings', function ($settings) {
    // Change $settings here...
    return $settings;
}, 10, 1);
```

