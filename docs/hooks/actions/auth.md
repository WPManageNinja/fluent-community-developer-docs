---
title: "Auth Actions"
description: "Auth action hooks for FluentCommunity."
---

# Auth Actions

5 unique action hooks currently map to this category, across 5 call sites.

## Hook Inventory

| Hook | Edition | Call Sites | First Source |
| --- | --- | --- | --- |
| [`fluent_community/auth/before_auth_page_process`](#fluent-community-auth-before-auth-page-process) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:187` |
| [`fluent_community/auth/show_invitation_for_user`](#fluent-community-auth-show-invitation-for-user) | Core | 1 | `fluent-community/Modules/Auth/AuthModdule.php:346` |
| [`fluent_community/invitation_created`](#fluent-community-invitation-created) | Core | 1 | `fluent-community/Modules/Auth/Classes/InvitationService.php:200` |
| [`fluent_community/invitation_link_created`](#fluent-community-invitation-link-created) | Core | 1 | `fluent-community/Modules/Auth/Classes/InvitationService.php:218` |
| [`fluent_community/user/password_changed`](#fluent-community-user-password-changed) | Core | 1 | `fluent-community/app/Http/Controllers/ProfileController.php:621` |

<a id="fluent-community-auth-before-auth-page-process"></a>

## `fluent_community/auth/before_auth_page_process`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires on the auth page after the redirect shortcuts run and before the plugin picks a form.

When it runs, a signed-in visitor without an invitation has already been redirected away. A signed-in visitor who is already in the invited space has been sent to that space. A one-click accept of a personal email invitation has been handled. The page can still redirect after this hook: to the WordPress lost-password page when FluentAuth is not available, or to a custom signup URL. This is the earliest place to stop the auth page with your own redirect and `exit()`. Both arguments can be empty. `$currentUserId` is `0` for a guest. `$invitation` is `null` unless a valid `invitation_token` was supplied.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$currentUserId` | `int` | The signed-in user ID, or `0`. |
| 2 | `$invitation` | `\FluentCommunity\Modules\Auth\Classes\Invitation` | The resolved invitation, still valid, or `null`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:187` | `$currentUserId` (int)<br>`$inviation` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/auth/before_auth_page_process', function ($currentUserId, $invitation) {
    // Your code here, with $currentUserId and $invitation...
}, 10, 2);
```

**Related:** [`fluent_community/auth/pre_content`](/hooks/filters/auth#fluent-community-auth-pre-content) · [`fluent_community/auth/invitation`](/hooks/filters/auth#fluent-community-auth-invitation)

<a id="fluent-community-auth-show-invitation-for-user"></a>

## `fluent_community/auth/show_invitation_for_user`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires to render the accept-invitation screen for a signed-in user who arrived with a valid invitation.

The plugin reaches it only when the visitor is logged in and the invitation is valid. The invitation must also have no email, or an email that matches the signed-in account. Core attaches `InvitationHandler::showCommunityOnBoard()`, so your callback adds to that screen and does not replace it. Echo your output. The plugin draws it inside the auth page body from `fluent_community/headless/content`.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$invitation` | `\FluentCommunity\Modules\Auth\Classes\Invitation` | The invitation being accepted. |
| 2 | `$frameData` | `array` | Auth page frame data: `logo`, `title`, `description`, `button_label`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/AuthModdule.php:346` | `$inviation` (mixed)<br>`$frameData` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/auth/show_invitation_for_user', function ($invitation, $frameData) {
    // Your code here, with $invitation and $frameData...
}, 10, 2);
```

**Related:** [`fluent_community/auth/invitation`](/hooks/filters/auth#fluent-community-auth-invitation) · [`fluent_community/headless/content`](/hooks/actions/rendering#fluent-community-headless-content)

<a id="fluent-community-invitation-created"></a>

## `fluent_community/invitation_created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after an email invitation to a space or course is stored.

`InvitationService::invite()` fires it after every duplicate and membership check has passed. It fires before the plugin sends the invitation email. If a callback throws, the invitation stays stored and no email goes out. The invitee's address is in `message` and the token is in `message_rendered`. Link invitations take a different path and fire `fluent_community/invitation_link_created` instead.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$invitation` | `\FluentCommunity\Modules\Auth\Classes\Invitation` | The stored invitation. Its `status` is `pending`. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/Classes/InvitationService.php:200` | `$inviation` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/invitation_created', function ($invitation) {
    // Your code here, with $invitation...
}, 10, 1);
```

**Related:** [`fluent_community/invitation_link_created`](#fluent-community-invitation-link-created) · [`fluent_community/create_invitation_link`](/hooks/filters/auth#fluent-community-create-invitation-link)

<a id="fluent-community-invitation-link-created"></a>

## `fluent_community/invitation_link_created`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a shareable invitation link is created for a space.

A link invitation differs from an email invitation. Its `message` is empty and its `status` is `active`, not `pending`. Its `meta` holds the `title`, `limit` and `expire_date` that the moderator chose. No email is sent. The row's `reactions_count` column counts uses of the link. The plugin adds one each time the link adds a new member to the space, by signup, login or accept.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$invitation` | `\FluentCommunity\Modules\Auth\Classes\Invitation` | The stored link invitation. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/Modules/Auth/Classes/InvitationService.php:218` | `$inviation` (mixed) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/invitation_link_created', function ($invitation) {
    // Your code here, with $invitation...
}, 10, 1);
```

**Related:** [`fluent_community/invitation_created`](#fluent-community-invitation-created) · [`fluent_community/create_invitation_link`](/hooks/filters/auth#fluent-community-create-invitation-link)

<a id="fluent-community-user-password-changed"></a>

## `fluent_community/user/password_changed`

- **Type:** action
- **Edition:** Core
- **Call sites:** 1
- **When it fires:** Fires after a member changes their own password in the portal profile settings.

Only this self-service change fires it. A password reset through WordPress or an edit by an administrator does not. `wp_set_password()` has already destroyed every session. The controller has then issued a new auth cookie for the current session, so the user stays signed in. New REST and AJAX nonces are created right after the hook. Only the user ID is passed.

### Parameters

| # | Name | Type | Description |
| --- | --- | --- | --- |
| 1 | `$userId` | `int` | WordPress user ID whose password changed. |

### Call Sites

| Edition | Source | Parameters |
| --- | --- | --- |
| Core | `fluent-community/app/Http/Controllers/ProfileController.php:621` | `$user->ID` (int) |

### Example

To run your code when this action fires, add a callback with `add_action()`:

```php
add_action('fluent_community/user/password_changed', function ($userId) {
    // Your code here, with $userId...
}, 10, 1);
```

